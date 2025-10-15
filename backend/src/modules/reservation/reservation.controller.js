const { Op, literal } = require('sequelize');
const { sequelize, Car, Reservation, User, CarAvailability } = require('../../models');
const { calculateReservationCost } = require('../../utils/calculateReservationCost')
const { 
  publishGuestSoftReservation, 
  publishLoggedInUserReservation,
  buildReservationNotificationData,
  publishNotificationSafe 
} = require('../../services/notifications/notificationPublisher');
const redisClient = require("../../config/redisConfig");

const addDays = (date, days) => {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
};

/**
 * List cars that are free for the supplied pickup/drop-off window (and optional location).
 * Applies Redis caching to avoid repeated heavy queries for identical windows.
 */
exports.getAvailableCars = async (req, res) => {
    try {
        const {
            pickupLocation = '',
            startDate,
            endDate,
            page = 1,
            limit = 10,
        } = req.query;

        const pageInt = Math.max(parseInt(page, 10) || 1, 1);
        const limitInt = Math.max(Math.min(parseInt(limit, 10) || 10, 50), 1);

        const now = new Date();
        let start = startDate ? new Date(`${startDate}T00:00:00Z`) : now;
        if (Number.isNaN(start.getTime())) start = now;

        let end = endDate ? new Date(`${endDate}T00:00:00Z`) : addDays(start, 1);
        if (Number.isNaN(end.getTime()) || end <= start) {
            end = addDays(start, 1);
        }

        const normalizedStart = start.toISOString().split('T')[0];
        const normalizedEnd = end.toISOString().split('T')[0];
        const cacheKey = `available:${normalizedStart}:${normalizedEnd}:pickup:${pickupLocation || 'any'}:page:${pageInt}:limit:${limitInt}`;

        // Attempt to serve from cache first
        try {
            const cached = await redisClient.get(cacheKey);
            if (cached) {
                return res.json(JSON.parse(cached));
            }
        } catch (cacheError) {
            console.warn("Failed to read availability cache:", cacheError.message);
        }

        const carWhere = {};
        if (pickupLocation && pickupLocation.trim()) {
            const normalizedLocation = pickupLocation.trim();
            const locationTerms = normalizedLocation
                .split(',')
                .map((term) => term.trim())
                .filter((term) => term.length > 1 && term.toLowerCase() !== normalizedLocation.toLowerCase());

            const locationClauses = [
                { location: { [Op.iLike]: `%${normalizedLocation}%` } },
            ];

            locationTerms.forEach((term) => {
                locationClauses.push({ location: { [Op.iLike]: `%${term}%` } });
            });

            carWhere[Op.or] = locationClauses;
        }

        const { rows: cars, count } = await Car.scope({ method: ['availableIn', normalizedStart, normalizedEnd] }).findAndCountAll({
            where: carWhere,
            distinct: true,
            offset: (pageInt - 1) * limitInt,
            limit: limitInt,
            order: [['id', 'ASC']],
        });

        const simplifiedCars = cars.map(car => ({
            id: car.id,
            make: car.make,
            model: car.model,
            year: car.year,
            carType: car.carType,
            dailyRate: car.dailyRate,
            weeklyRate: car.weeklyRate,
            monthlyRate: car.monthlyRate,
            tag: car.tag,
            location: car.location,
            photos: car.photos,
        }));

        const responsePayload = {
            cars: simplifiedCars,
            total: count,
            page: pageInt,
            totalPages: Math.ceil(count / limitInt),
            window: {
                startDate: normalizedStart,
                endDate: normalizedEnd,
            },
        };

        try {
            // cache for 60 seconds to balance freshness and performance
            await redisClient.set(cacheKey, JSON.stringify(responsePayload), { EX: 60 });
        } catch (cacheError) {
            console.warn("Failed to write availability cache:", cacheError.message);
        }

        res.json(responsePayload);
    } catch (error) {
        console.error('Error fetching available cars:', error);
        res.status(500).json({ error: "Error fetching available cars" });
    }
};

/**
 * Return the reservation-focused view of a single car.
 */
exports.getCarById = async (req, res) => {
    try {
        const { id } = req.params;

        const car = await Car.findByPk(id, {
            attributes: [
                "id",
                "make",
                "model",
                "year",
                "color",
                "mileage",
                "transmission",
                "fuelType",
                "dailyRate",
                "weeklyRate",
                "monthlyRate",
                "tag",
                "location",
                "photos",
                "description",
                "carType",
                "status"
            ]
        });
        if (!car) {
            return res.status(404).json({ error: "Car not found" });
        }
        res.json(car);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error fetching car details" });
    }
};

/**
 * Create a reservation, handling both guest and authenticated flows, including conflict checks.
 */
exports.createReservation = async (req, res) => {
    const { 
        carId, 
        startDate, 
        endDate, 
        pickupLocation, 
        dropoffLocation, 
        firstName, 
        lastName, 
        email,
        specialRequests,
        phoneNumber,
        driverLicenseNumber,
        paystackReference
    } = req.body;

    const customerId = req.userId;

    let transaction;

    try {
        transaction = await sequelize.transaction();

        let user;
        const isGuest = !customerId;

        if (isGuest) {
            // Find or create the guest user record
            [user] = await User.findOrCreate({
                where: { email },
                defaults: {
                    firstName, lastName, email, phoneNumber,
                    driverLicenseNumber, accountType: 'guest', isVerified: false
                },
                transaction
            });
        } else {
            user = await User.findByPk(customerId, { transaction });
        }

        // Check if car exists & is available
        const car = await Car.findByPk(carId, {
            transaction,
            attributes: ['id', 'dailyRate', 'weeklyRate', 'monthlyRate', 'make', 'model', 'year']
        });
        if (!car) {
            await transaction.rollback();
            return res.status(404).json({ message: "Car not found." });
        }

        const { totalCost, totalDays } = calculateReservationCost(car, startDate, endDate);


        /**const paymentResult = await paymentService.verifyPayment({
            amount: totalCost,
            reference: paystackReference,
        });

        if (!paymentResult.success) {
            await transaction.rollback();
            return res.status(400).json({ message: `Payment verification failed: ${paymentResult.message}` });
        }
        **/
        // Conflict Handling (against firm holds: 'confirmed' or 'pending')
        const firmConflict = await Reservation.findOne({
            where: {
                carId,
                status: { [Op.in]: ['confirmed', 'pending'] },
                startDate: { [Op.lte]: endDate },
                endDate: { [Op.gte]: startDate }
            },
            transaction
        });

        if (firmConflict) {
            await transaction.rollback();
            //trigger refund
            return res.status(409).json({ error: "Car is unavailable; a firm reservation already exists." });
        }

        if (!isGuest) { // Only logged-in users can override
            await Reservation.update({
                status: 'canceled',
                overridenBy: customerId,
                notes: literal(`CONCAT(COALESCE(notes, ''), ' | Overridden by User ID: ${customerId} on ${new Date().toISOString()}')`)
            }, {
                where: {
                    carId,
                    status: 'soft', // Target only soft reservations
                    startDate: { [Op.lte]: endDate },
                    endDate: { [Op.gte]: startDate }
                },
                transaction
            });
        }
        const finalStatus = isGuest ? 'soft' : 'confirmed';
        const reservationType = isGuest ? 'guest' : 'personal_account';
        // Create reservation
        const reservation = await Reservation.create({
            userId: user.id,
            carId,
            reservationType,
            startDate,
            endDate,
            pickupLocation,
            dropoffLocation,
            specialRequests,
            status: finalStatus,
            paymentStatus: 'paid', 
            totalCost,
            totalDays,

        }, { transaction });
        await transaction.commit();

        // Send email notifications (non-blocking)
        try {
            const cacheKey = `user:${user.id}:reservation:${reservation.id}`;
            const reservationDetailsForCache = {
                ...reservation.toJSON(),
                car: { make: car.make, model: car.model, year: car.year },
                customer: { firstName: user.firstName, lastName: user.lastName, email: user.email }
            };
            const cacheExpirySeconds = (new Date(endDate).getTime() - Date.now()) / 1000;
            await redisClient.set(cacheKey, JSON.stringify(reservationDetailsForCache), { EX: Math.round(cacheExpirySeconds) });
        } catch (cacheError) {
            console.error("Failed to cache reservation:", cacheError);
        }

        // Send notification
        const notificationData = buildReservationNotificationData(reservation, car, user, reservationType);
        if (isGuest) {
            publishNotificationSafe(publishGuestSoftReservation, notificationData);
        } else {
            publishNotificationSafe(publishLoggedInUserReservation, notificationData);
        }
        
        res.status(201).json({
            message: `Reservation successfully created with status: ${finalStatus}`,
            reservation,
        });

        
    } catch (error) {
        if (transaction) await transaction.rollback();
        console.error("Error during final reservation creation:", error);
        res.status(500).json({ message: "An error occurred during the reservation process." });
    }
};

/**
 * Return the paginated reservations for the currently authenticated Supabase user.
 * Employs Redis caching to accelerate repeat fetches.
 */
exports.getUserReservations = async (req, res) => {
    try {
        const supabaseUserId = req.user?.id; // Supabase UUID
        const { page = 1, limit = 10 } = req.query;

        // Get local user that matches the Supabase user
        const localUser = await User.findOne({ where: { supabaseId: supabaseUserId } });
            if (!localUser) {
            return res.status(404).json({ message: "User not found in local database." });
        }

        const userId = localUser.id; // ✅ Integer ID (local database)
        const cacheKey = `user:${userId}:reservations:page:${page}:limit:${limit}`;

        // Check cache first
        const cachedReservations = await redisClient.get(cacheKey);
        if (cachedReservations) {
            return res.json(JSON.parse(cachedReservations));
        }

        // If not in cache, query the database
        const { rows: reservations, count } = await Reservation.findAndCountAll({
            where: { userId },
            include: { model: Car, as: 'car', attributes: ['make', 'model', 'year', 'photos'] },
            order: [['startDate', 'DESC']],
            offset: (page - 1) * limit,
            limit: limit
        });

        const response = {
            reservations,
            total: count,
            page: parseInt(page, 10),
            totalPages: Math.ceil(count / limit)
        };

        //  Store the result in cache for future requests (e.g., for 5 minutes)
        await redisClient.set(cacheKey, JSON.stringify(response), { EX: 300 });

        res.json(response);
    } catch (error) {
        console.error("Error fetching user reservations:", error);
        res.status(500).json({ message: "Failed to retrieve reservations." });
    }
};



/**
 * Patch an existing reservation (owned by the authenticated user) while preventing conflicts.
 */
exports.updateReservation = async (req, res) => {
    const { id } = req.params;
    const supabaseUserId = req.user?.id;
    const newDetails = req.body;
    let transaction;


    try {
        // Get local user (since Supabase uses UUID)
        const localUser = await User.findOne({ where: { supabaseId: supabaseUserId } });
        if (!localUser) {
        return res.status(404).json({ message: "User not found in local database." });
        }

        const userId = localUser.id; // ✅ Integer ID (used in foreign key)
        transaction = await sequelize.transaction();

        // Find the user's reservation
        const reservation = await Reservation.findOne({ where: { id, userId }, transaction });
        if (!reservation) {
            await transaction.rollback();
            return res.status(404).json({ message: "Reservation not found or you do not have permission to edit it." });
        }

        // Check for conflicts with the new dates, EXCLUDING the current reservation
        if (newDetails.startDate || newDetails.endDate) {
            const startDate = newDetails.startDate || reservation.startDate;
            const endDate = newDetails.endDate || reservation.endDate;

            const conflict = await Reservation.findOne({
                where: {
                    id: { [Op.ne]: id }, // Exclude the current reservation from the check
                    carId: reservation.carId,
                    status: { [Op.in]: ['confirmed', 'pending'] },
                    [Op.or]: [
                        { startDate: { [Op.between]: [startDate, endDate] } },
                        { endDate: { [Op.between]: [startDate, endDate] } },
                        { [Op.and]: [{ startDate: { [Op.lte]: startDate } }, { endDate: { [Op.gte]: endDate } }] }
                    ]
                },
                transaction
            });

            if (conflict) {
                await transaction.rollback();
                return res.status(409).json({ message: "The car is not available for the newly selected dates." });
            }
        }

        // Update the reservation. The 'beforeSave' hook will auto-recalculate cost and days.
        await reservation.update(newDetails, { transaction });
        await transaction.commit();

        // Invalidate cache entries related to this user's reservations
        await redisClient.del(`user:${userId}:reservation:${id}`);
        // For simplicity, we can also delete the list cache. More advanced patterns exist.
        const keys = await redisClient.keys(`user:${userId}:reservations:*`);
        if (keys.length > 0) {
            await redisClient.del(keys);
        }

        res.json({ message: "Reservation updated successfully.", reservation });
    } catch (error) {
        if (transaction) await transaction.rollback();
        console.error("Error updating reservation:", error);
        res.status(500).json({ message: "Failed to update reservation." });
    }
};

/**
 * Admin helper endpoint that lists upcoming reservations with car and user context.
 */
exports.getUpcomingReservationsAdmin = async (req, res) => {
    try {
        const limit = parseInt(req.query.limit, 10) || 20;
        const now = new Date();

        const reservations = await Reservation.findAll({
            where: {
                startDate: { [Op.gte]: now },
                status: { [Op.in]: ['confirmed', 'pending', 'soft'] }
            },
            include: [
                { model: Car, as: 'car', attributes: ['id', 'make', 'model', 'year', 'photos', 'location'] },
                { model: User, as: 'user', attributes: ['id', 'firstName', 'lastName', 'email', 'phoneNumber'] }
            ],
            order: [['startDate', 'ASC']],
            limit
        });

        const payload = reservations.map((reservation) => ({
            id: reservation.id,
            startDate: reservation.startDate,
            endDate: reservation.endDate,
            status: reservation.status,
            car: reservation.car,
            user: reservation.user,
            pickupLocation: reservation.pickupLocation,
            dropoffLocation: reservation.dropoffLocation,
            reservationType: reservation.reservationType,
            createdAt: reservation.createdAt
        }));

        res.json({ reservations: payload });
    } catch (error) {
        console.error("Admin upcoming reservations error:", error);
        res.status(500).json({ message: "Failed to fetch upcoming reservations." });
    }
};
