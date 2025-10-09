const { Op, literal } = require('sequelize');
const { Car, Reservation, User, CarAvailability } = require('../../models');
const GUEST_RESERVE_WINDOW = parseInt(process.env.GUEST_RESERVE_WINDOW || "30", 10);


exports.getAvailableCars = async (req, res) => {
    try {
        const { pickupLocation, dropoffLocation, startDate, endDate, page = 1, limit = 10 } = req.query;
        if (!pickupLocation || !startDate || !endDate) {
            return res.status(400)
            .json({ message: "Missing required parameters" });
        }

        const pageInt = parseInt(page, 10);
        const limitInt = parseInt(limit, 10);

        //Find cars available in that time range
        const {rows: cars, count } = await Car.findAndCountAll({
            where: {
                location: { [Op.iLike]: `%${pickupLocation}%` },
                [Op.and]: literal(`
                    NOT EXISTS (
                        SELECT 1 
                        FROM reservations r
                        WHERE r.car_id = "Car"."id"
                        AND r.status IN ('confirmed','pending')
                        AND NOT (
                            r.end_date < '${startDate}' OR 
                            r.start_date > '${endDate}'
                        )
                    )
                `),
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

        res.json({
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
    } = req.body;

    const customerId = req.userId;
    const guestId = req.guestId; // from guestMiddleware

    let transaction;

    try {
        transaction = await Car.sequelize.transaction();
        // Check if car exists & is available
        const car = await Car.findByPk(carId, { transaction });
        if (!car || car.status !== "available") {
            await transaction.rollback();
            return res.status(404)
                    .json({ message: "Car not found or unavailable" });
        }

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
            return res.status(409).json({ error: "Car is unavailable; a firm reservation already exists." });
        }

        
        // Determine Reservation Details
        let userId = customerId || null;
        let reservationType;
        let finalStatus;
        
        if (customerId) {
            // logged-in user
            reservationType = "personal_account";
            finalStatus = "pending";
        } else {
            // guest user
            reservationType = "guest";
            finalStatus = "soft";

            // guest details validation
            if (!email || !firstName || !lastName || !phoneNumber || !driverLicenseNumber) {
                await transaction.rollback();
                return res.status(400).json({
                    message: "As a guest, you must provide full name, email, phone number, and driver license number."
                });
            }

            // Create/Find Guest User record (for FK)
            const [guestUser, created] = await User.findOrCreate({
                where: { email },
                defaults: {
                    firstName, lastName, email, phoneNumber, driverLicenseNumber,
                    accountType: 'customer',
                    isVerified: false,
                    supabaseId: literal('gen_random_uuid()') 
                },
                transaction
            });
            userId = guestUser.id;
        }

        // Handle Soft Reserve Overrides (If an account holder is booking, they override any soft reserves)
        if (customerId) {
            await Reservation.update({
                status: 'canceled', // Cancel the soft reservation
                overridenBy: customerId,
                notes: literal(`CONCAT(COALESCE(notes, ''), ' | Overriden by User ID: ${customerId} at ${new Date().toISOString()}')`)
            }, {
                where: {
                    carId,
                    status: 'soft',
                    startDate: { [Op.lte]: endDate },
                    endDate: { [Op.gte]: startDate }
                },
                transaction
            });
        }
    
        // Create reservation
        const reservation = await Reservation.create({
            userId,
            carId,
            guestId: guestId || null,
            reservationType,
            startDate,
            endDate,
            pickupLocation,
            dropoffLocation,
            specialRequests,
            status: finalStatus,
        }, { transaction });
        await transaction.commit();

        let successMessage;
        if (reservationType === 'guest') {
            const expirationMinutes = GUEST_RESERVE_WINDOW;
            successMessage = `Your soft-reserve has been successfully placed! You have exactly ${expirationMinutes} minutes to create an account using the email address (${email}) and complete the payment. If you do not create an account and confirm payment within this time, your soft-reserve hold will expire and the car may become available to others.`;
        } else {
            successMessage = "Firm reservation created successfully. Please proceed to payment to confirm the booking.";
        }

        return res.status(201).json({
            message: successMessage,
            reservation,
            confirmationWindowMinutes: reservationType === 'guest' ? GUEST_RESERVE_WINDOW : null
        });
    } catch (error) {
        if (transaction) await transaction.rollback();
        console.error(error);
        return res.status(500).json({ error: "Error reserving car" });
    }
};
