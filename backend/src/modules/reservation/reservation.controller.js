const jwt = require('jsonwebtoken');
const { Op, literal } = require('sequelize');
const { sequelize, Car, Reservation, User, CarAvailability } = require('../../models');
const paymentService = require('../../services/payment/payment.service');
const { calculateReservationCost } = require('../../utils/calculateReservationCost')
const { 
  publishGuestSoftReservation, 
  publishLoggedInUserReservation,
  publishGuestReservationOverride,
  buildReservationNotificationData,
  publishNotificationSafe 
} = require('../../services/notifications/notificationPublisher');
const redisClient = require("../../config/redisConfig");

exports.getAvailableCars = async (req, res) => {
    try {
        const { pickupLocation, dropoffLocation, startDate, endDate, page = 1, limit = 10 } = req.query;

        const pageInt = parseInt(page, 10);
        const limitInt = parseInt(limit, 10);

        if (new Date(startDate) > new Date(endDate)) {
        return res.status(400).json({
            status: 'error',
            message: 'End date must be after start date.',
        });
        }

        //Find cars available in that time range
        const {rows: cars, count } = await Car.scope(
            ({method: ['availableIn', startDate, endDate] })
        ).findAndCountAll({
            where: {
                location: { [Op.iLike]: `%${pickupLocation}%` },
            },
            attributes: {
                include: [
                    [
                        literal(`(
                            CASE
                                WHEN EXISTS (
                                    SELECT 1
                                    FROM reservations AS r
                                    WHERE
                                        r.car_id = "Car"."id"
                                        AND r.status IN ('confirmed', 'pending')
                                        AND (r.start_date, r.end_date)
                                        OVERLAPS ('${startDate}'::DATE, '${endDate}'::DATE)
                                    )
                                    THEN 'UNAVAILABLE'
                                    ELSE 'AVAILABLE'
                                END
                        )`),
                        'availabilityStatus'
                    ]
                ]
            },

            distinct: true,
            offset: (pageInt - 1) * limitInt,
            limit: limitInt,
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

        res.status(200).json({
            cars: simplifiedCars,
            total: count,
            page: pageInt,
            totalPages: Math.ceil(count / limitInt)
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error fetching available cars" });
    }
};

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
        promoCode
    } = req.body;

    const localUser = req.user;
    const isGuest = !localUser;

    let transaction;
    let overriddenReservations = [];

    try {
        transaction = await sequelize.transaction();

        let user;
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
            user = await User.findOne({
                where: { id: localUser.id },
                transaction
            });

            if (!user) {
                await transaction.rollback();
                return res.status(404).json({ message: "User not found." });
            }

            // Sync user data into request body for downstream logic
            Object.assign(req.body, {
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                phoneNumber: user.phoneNumber,
                driverLicenseNumber: user.driverLicenseNumber
            });
        }

        // Check if car exists & is availablea
        const car = await Car.findByPk(carId, {
            transaction,
            attributes: ['id', 'dailyRate', 'weeklyRate', 'monthlyRate', 'make', 'model', 'year']
        });
        if (!car) {
            await transaction.rollback();
            return res.status(404).json({ message: "Car not found." });
        }

        // Calculate cost
        const { totalCost: initialCost, totalDays } = calculateReservationCost(car, startDate, endDate);
        let totalCost = initialCost;
        if (promoCode && promoCode.trim().toUpperCase() === 'KONNECT') {
            totalCost = totalCost * 0.95; // 5% discount
        }


        // Conflict Handling (against firm holds: 'confirmed' or 'pending')
        const conflictStatuses = ['confirmed', 'pending'];
        if (isGuest) {
            // Guests are blocked by ALL types of reservations, including other soft holds
            conflictStatuses.push('soft');
        }

        const conflict = await Reservation.findOne({
            where: {
                carId,
                status: { [Op.in]: conflictStatuses }, // Use the dynamic list
                startDate: { [Op.lte]: endDate },
                endDate: { [Op.gte]: startDate }
            },
            transaction
        });

        if (conflict) {
            await transaction.rollback();
            const message = isGuest 
                ? "This car is temporarily on hold or already booked. Please try different dates."
                : "This car has a confirmed booking for the selected dates.";
            return res.status(409).json({ error: message });
        }

        // Guest vs Existing user flow
        let reservationData = {
            userId: user.id,
            carId,
            startDate,
            endDate,
            pickupLocation,
            dropoffLocation,
            specialRequests,
            totalCost,
            totalDays,
        };

        let reservation, finalStatus, reservationType;

        if (isGuest) {
            // Guest flow → soft hold for 12 hours
            finalStatus = 'soft';
            reservationType = 'guest';

            const twelveHoursLater = new Date(Date.now() + 12 * 60 * 60 * 1000);

            reservation = await Reservation.create({
                ...reservationData,
                status: finalStatus,
                reservationType,
                expiresAt: twelveHoursLater,
                paymentStatus: 'unpaid'
            }, { transaction });

        } else {
            // Logged-in user flow → verify and confirm

            // Find overlapping soft reservations BEFORE canceling them
            overriddenReservations = await Reservation.findAll({
                where: {
                    carId,
                    status: 'soft',
                    startDate: { [Op.lte]: endDate },
                    endDate: { [Op.gte]: startDate }
                },
                include: [
                    { model: User, as: 'user', required: true },
                    { model: Car, as: 'car', required: true }
                ],
                transaction
            });

            // Cancel overlapping soft reservations
            await Reservation.update({
                status: 'canceled',
                overridenBy: user.id,
                notes: literal(`CONCAT(COALESCE(notes, ''), ' | Overridden by User ID: ${user.id} on ${new Date().toISOString()}')`)
            }, {
                where: {
                    carId,
                    status: 'soft',
                    startDate: { [Op.lte]: endDate },
                    endDate: { [Op.gte]: startDate }
                },
                transaction
            });

            finalStatus = 'pending';
            reservationType = 'personal_account';

            const fifteenMinutesLater = new Date(Date.now() + 15 * 60 * 1000);

            reservation = await Reservation.create({
                ...reservationData,
                status: finalStatus,
                reservationType,
                paymentStatus: 'unpaid',
                expiresAt: fifteenMinutesLater
            }, { transaction });
        }

        // await transaction.commit();

        // Notify guests whose reservations were overridden
        if (!isGuest && overriddenReservations && overriddenReservations.length > 0) {
            for (const overriddenRes of overriddenReservations) {
                const overrideNotificationData = {
                    reservationId: overriddenRes.id,
                    userId: overriddenRes.user.id,
                    firstName: overriddenRes.user.firstName,
                    email: overriddenRes.user.email,
                    carDetails: {
                        make: overriddenRes.car.make,
                        model: overriddenRes.car.model,
                        year: overriddenRes.car.year,
                        color: overriddenRes.car.color
                    },
                    reservationDetails: {
                        startDate: overriddenRes.startDate,
                        endDate: overriddenRes.endDate
                    },
                    overrideDate: new Date().toLocaleString()
                };
                
                publishNotificationSafe(publishGuestReservationOverride, overrideNotificationData);
            }
        }

        await transaction.commit();

        // Cache reservation
        try {
            const cacheKey = `reservation:${reservation.id}`;
            const isGuest = reservation.reservationType === 'guest';
            const expiryInSeconds = isGuest ? 12 * 60 * 60 : 15 * 60; // 12 hours or 15 minutes
            await redisClient.set(cacheKey, JSON.stringify(reservation.toJSON()), { EX:expiryInSeconds });
        } catch (cacheError) {
            console.error("Failed to cache reservation:", cacheError);
        }

        // Send Notifications
        let signupToken;
        if (isGuest) {
            // 1. Generate the secure signup token for the guest
            signupToken = jwt.sign(
                {
                    userId: user.id,
                    reservationId: reservation.id
                },
                process.env.JWT_SECRET,
                { expiresIn: '12h' } // Token is valid for the duration of the hold
            );

            const notificationData = buildReservationNotificationData(reservation, car, user, reservationType);
            notificationData.signupToken = signupToken;
            // Send guest reminder email about 12-hour window + signup link
            publishNotificationSafe(publishGuestSoftReservation, {
                ...notificationData,
                signupToken
            });
        } else {
            // Confirmed booking notification
            const notificationData = buildReservationNotificationData(reservation, car, user, reservationType);
            publishNotificationSafe(publishLoggedInUserReservation, notificationData);
        }

        // Send Response
        return res.status(201).json({
            message: isGuest
                ? "Soft reservation created. Complete sign up & payment within 12 hours to confirm your booking."
                : "Reservation created. Please complete payment within 15 minutes to confirm your booking.",
            reservation,
            discountApplied: promoCode?.toUpperCase() === 'KONNECT',
            signupToken
        });

    }catch (error) {
        console.error("Error during reservation creation:", error);

        if (transaction && !transaction.finished) {
            try {
                await transaction.rollback();
            } catch (rollbackError) {
                console.warn("Rollback skipped or failed:", rollbackError.message);
            }
        }

        res.status(500).json({
            message: "An error occurred during the reservation process.",
            error: error.message
        });
    }
}

exports.getUserReservations = async (req, res) => {
    try {
        const userId = req.userId; 
        const { page = 1, limit = 10 } = req.query;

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


exports.confirmReservation = async (req, res) => {
    const { reservationId, paystackReference } = req.body;
    const localUser = req.user;
    if (!localUser) {
            return res.status(401).json({ message: "Aunthentication failed, User not found in local database." });
        }

    let transaction;
    try {
        transaction = await sequelize.transaction();

        

        // Find the reservation
        const reservation = await Reservation.findOne({
            where: { 
                id: reservationId, 
                userId: localUser.id,
                status: 'soft' 
            }, 
            transaction 
        });
        if (!reservation) {
            await transaction.rollback();
            return res.status(404).json({ message: "Reservation not found." });
        }

        const car = await Car.findByPk(reservation.carId, { transaction });

        const paymentResult = await paymentService.verifyPayment({
            amount: reservation.totalCost, // Verify against the amount stored in the DB
            reference: paystackReference,
        });

        if (!paymentResult.success) {
            await transaction.rollback();
            return res.status(400).json({ message: `Payment verification failed: ${paymentResult.message}` });
        }
    
        // Update reservation status
        await reservation.update({ 
            status: 'confirmed',
            paymentStatus: 'paid',
            expiresAt: null // Clear expiration since it's now confirmed 
        }, { transaction });

        await transaction.commit();

        // Invalidate cache for this reservation and the user's reservation list
        try {
            await redisClient.del(`user:${localUser.id}:reservation:${reservationId}`);
            const keys = await redisClient.keys(`user:${localUser.id}:reservations:*`);
            if (keys.length > 0) {
                await redisClient.del(keys);
            }
        } catch (cacheError) {
            console.error("Failed to invalidate cache:", cacheError);
        }

        // send booking confirmed email
        const notificationData = buildReservationNotificationData(reservation, car, localUser, 'personal_account');
        publishNotificationSafe(publishLoggedInUserReservation, notificationData);

        res.status(200).json({ message: "Reservation confirmed successfully.", reservation });
    } catch (error) {
        if (transaction) await transaction.rollback();
        console.error("Error confirming reservation:", error);
        res.status(500).json({ message: "Failed to confirm reservation." });
    }
};

exports.updateReservation = async (req, res) => {
    const { id } = req.params;
    const newDetails = req.body;
    const localUser = req.user;

    if (!localUser) {
        return res.status(404).json({ message: "User not found in local database." });
    }

    let transaction;
    try {
        transaction = await sequelize.transaction();

        // Find the user's reservation
        const reservation = await Reservation.findOne({ where: { id: id, userId:localUser.id }, transaction });
        if (!reservation) {
            await transaction.rollback();
            return res.status(404).json({ message: "Reservation not found or you do not have permission to edit it." });
        }

        // Check for conflicts with the new dates, EXCLUDING the current reservation
        if (newDetails.startDate || newDetails.endDate) {
            const startDate = newDetails.startDate || reservation.startDate;
            const endDate = newDetails.endDate || reservation.endDate;

            if (new Date(endDate) < new Date(startDate)) {
                await transaction.rollback();
                return res.status(400).json({
                    message: "End date cannot be earlier than start date."
                });
             }
            const conflict = await Reservation.findOne({
                where: {
                    id: { [Op.ne]: id }, // Exclude the current reservation from the check
                    carId: reservation.carId,
                    status: { [Op.in]: ['confirmed', 'pending', 'soft'] },
                    [Op.and]: [
                        { startDate: { [Op.lte]: endDate } },
                        { endDate: { [Op.gte]: startDate } }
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
        await redisClient.del(`user:${localUser.id}:reservation:${id}`);
    
        const keys = await redisClient.keys(`user:${localUser.id}:reservations:*`);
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

exports.getReservationById = async (req, res) => {
    try {
        const { id } = req.params;
        const localUser = req.user;

        if (!localUser) {
            return res.status(401).json({ message: "Authentication required." });
        }

        const userId = localUser.id;


        const cacheKey = `user:${userId}:reservation:${id}`;

        //. Check cache first
        const cachedReservation = await redisClient.get(cacheKey);
        if (cachedReservation) {
            return res.json(JSON.parse(cachedReservation));
        }

        //  If not in cache, query the database
        const reservation = await Reservation.findOne({
            where: { 
                id, userId
            },
            include: [
                {
                    model: Car,
                    as: 'car',
                    attributes: ['id', 'make', 'model', 'year', 'photos', 'location']
                },
                {
                    model: User,
                    as: 'user',
                    attributes: ['id', 'firstName', 'lastName', 'email']
                }
            ]
        });

        if (!reservation) {
            return res.status(404).json({ message: "Reservation not found or you do not have permission to view it." });
        }

        const cacheExpirySeconds = (new Date(reservation.endDate).getTime() - Date.now()) / 1000;
        const finalExpiry = cacheExpirySeconds > 0 ? Math.round(cacheExpirySeconds) : 3600; // 1 hour

        await redisClient.set(cacheKey, JSON.stringify(reservation), { EX: finalExpiry });

        
        res.json(reservation);

    } catch (error) {
        console.error("Error fetching reservation by ID:", error);
        res.status(500).json({ message: "Failed to retrieve reservation details." });
    }
};

exports.cancelReservation = async (req, res) => {
    const { id } = req.params;
    const localUser = req.user;
    if (!localUser) {
        return res.status(401).json({ message: "Authentication required to cancel a resrvation." });
    }

    let transaction;

    try {
        transaction = await sequelize.transaction();
        // Find the reservation and ensure it belongs to the authenticated user
        const reservation = await Reservation.findByPk(id, {
            include: [
                {
                    model: Car, 
                    as: 'car', 
                    attributes: ['make', 'model', 'year'] 
                }],
            transaction,
        });

        if (!reservation) {
            await transaction.rollback();
            return res.status(404).json({ message: "Reservation not found." });
        }
        const isOwner = localUser.accountType === 'owner' && reservation.car?.ownerId === localUser.id;
        const isAdmin = localUser.accountType === 'admin';
        const isUser = reservation.userId === localUser.id;

        if (!isAdmin && !isOwner && !isUser) {
            await transaction.rollback();
            return res.status(403).json({ message: "You do not have permission to cancel this reservation." });
        }

        // 2️⃣Disallow canceling already canceled or completed reservations
        if (!['pending', 'soft'].includes(reservation.status)) {
            await transaction.rollback();
            return res.status(400).json({ message: "Only pending or soft reservations can be canceled." });
        }


        await reservation.update(
            {
                status: 'canceled',
                notes: literal(`CONCAT(COALESCE(notes, ''), ' | Canceled by user ID ${localUser.id} on ${new Date().toISOString()}')`)
            },
            { transaction }
        );
        await transaction.commit();

        try {
            await redisClient.del(`user:${localUser.id}:reservation:${id}`);
            const keys = await redisClient.keys(`user:${localUser.id}:reservations:*`);
            if (keys.length > 0) await redisClient.del(keys);
        } catch (cacheError) {
            console.error("Cache cleanup error:", cacheError);
        }

        // 6️⃣ (Optional) Notify the user or admin
        try {
            const notificationData = {
                type: 'reservation_canceled',
                userId: reservation.userId,
                data: {
                    reservationId: reservation.id,
                    canceledBy: localUser.id,
                    canceledByRole: localUser.accountType,
                    carDetails: reservation.car
                        ? `${reservation.car.make} ${reservation.car.model} (${reservation.car.year})`
                        : 'Unknown car',
                    canceledAt: new Date().toISOString(),
                },
            };

            await publishNotificationSafe(notificationData);
        } catch (notifyErr) {
            console.warn("Failed to send cancellation notification:", notifyErr.message);
        }

        // 7️⃣ Respond
        return res.status(200).json({
            message: "Reservation canceled successfully.",
            reservation
        });

    } catch (error) {
        if (transaction) await transaction.rollback();
        console.error("Error canceling reservation:", error);
        res.status(500).json({ message: "Failed to cancel reservation.", error: error.message });
    }
};
