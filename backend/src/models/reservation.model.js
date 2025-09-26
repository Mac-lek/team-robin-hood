'use strict';
module.exports = (sequelize, DataTypes) => {
    const Reservation = sequelize.define('Reservation', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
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
            type: DataTypes.ENUM('pending', 'confirmed', 'canceled', 'completed'),
            allowNull: false,
            defaultValue: 'pending'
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
        depositAmount: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: true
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

    return Reservation;
};
