'use strict';
const { differenceInCalendarDays } = require('date-fns');
const GUEST_RESERVE_WINDOW = parseInt(process.env.GUEST_RESERVE_WINDOW || "720", 10); // 12 hours in minutes 


// Helper function to calculate expiration time
const getExpirationTime = (minutes) => {
    return new Date(Date.now() + minutes * 60000);
};


module.exports = (sequelize, DataTypes) => {
    const Reservation = sequelize.define('Reservation', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        guestId: {
            type: DataTypes.STRING,       // comes from fingerprintjs visitorId
            allowNull: true,              // null if it's a logged-in user
            field: 'guest_id'
        },
        reservationType: {
            type: DataTypes.ENUM('guest', 'personal_account'),
            allowNull: false
        },
        startDate: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        endDate: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        status: {
            type: DataTypes.ENUM('pending', 'confirmed', 'canceled', 'soft'),
            allowNull: false,
            defaultValue: 'soft'
        },
        expiresAt: {
            type: DataTypes.DATE,
            allowNull: true,
            field: 'expires_at'
        },
        overridenBy: {
            type: DataTypes.INTEGER,
            allowNull: true,
            field: 'overriden_by'
        },
        totalCost: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false
        },
        paymentStatus: {
            type: DataTypes.ENUM('unpaid', 'paid', 'refunded'),
            allowNull: false,
            defaultValue: 'unpaid'
        },
        specialRequests: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        pickupLocation: {
            type: DataTypes.STRING,
            allowNull: false
        },
        dropoffLocation: {
            type: DataTypes.STRING,
            allowNull: false
        },
        depositAmount: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: true
        },
        totalDays: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        confirmationSentAt: {
            type: DataTypes.DATE,
            allowNull: true
        },
        reminderSentAt: {
            type: DataTypes.DATE,
            allowNull: true
        },
        notes: {
            type: DataTypes.TEXT,
            allowNull: true
        }                                           
    }, {
        tableName: 'reservations',
        timestamps: true,
        underscored: true
    });

    // Associations
    Reservation.associate = (models) => {
        Reservation.belongsTo(models.User, {
            foreignKey: 'userId',
            as: 'user'
        });
        Reservation.belongsTo(models.Car, {
            foreignKey: 'carId',
            as: 'car'
        });
        Reservation.hasMany(models.Payment, {
            foreignKey: 'reservationId',
            as: 'payment'
        });
        Reservation.hasMany(models.Review, {
            foreignKey: 'reservationId',
            as: 'reviews'
        });
    };

    // Hooks
    Reservation.beforeSave(async (reservation, options) => {
        if (reservation.startDate && reservation.endDate && reservation.carId) {
            const Car = reservation.sequelize.models.Car;
            const car = await Car.findByPk(reservation.carId);

            if (!car) throw new Error("Car not found for reservation");

            let days = differenceInCalendarDays(
                new Date(reservation.endDate),
                new Date(reservation.startDate)
            ) + 1; // inclusive of start date

            reservation.totalDays = days > 0 ? days : 0;

            let totalCost = 0;

            // Use monthly rate if applicable
            if (car.monthlyRate && days >= 30) {
                const months = Math.floor(days / 30);
                totalCost += months * car.monthlyRate;
                days -= months * 30;
            }

            // Use weekly rate if applicable
            if (car.weeklyRate && days >= 7) {
                const weeks = Math.floor(days / 7);
                totalCost += weeks * car.weeklyRate;
                days -= weeks * 7;
            }

            // Remaining days use daily rate
            totalCost += days * car.dailyRate;

            reservation.totalCost = totalCost;
        }
    });


    Reservation.beforeCreate((reservation) => {
        // Only apply expiration for 'soft' status (guest reservations)
        if (reservation.status === 'soft') {
            reservation.expiresAt = getExpirationTime(GUEST_RESERVE_WINDOW);
        } else {
            reservation.expiresAt = null; 
        }
    });

    return Reservation;
};
