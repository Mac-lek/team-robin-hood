'use strict';

module.exports = (sequelize, DataTypes) => {
    const Payment = sequelize.define('Payment', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        amount: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false
        },
        paymentType: {
            type: DataTypes.ENUM('deposit', 'full_payment', 'refund', 'late_fee', 'damage_fee'),
            allowNull: false
        },
        paymentMethod: {
            type: DataTypes.ENUM('credit_card', 'debit_card', 'paypal', 'bank_transfer', 'cash'),
            allowNull: false
        },
       status: {
            type: DataTypes.ENUM('pending', 'completed', 'failed', 'refunded'),
            allowNull: false,
            defaultValue: 'pending'
        },
        transactionId: {
            type: DataTypes.STRING,
            allowNull: true,
            unique: true
        },
        processedAt: {
            type: DataTypes.DATE,
            allowNull: true
        },
        refundedAt: {
            type: DataTypes.DATE,
            allowNull: true
        },
        refundAmount: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: true
        },
        refundReason: {
            type: DataTypes.STRING,
            allowNull: true
        },
        notes: {
            type: DataTypes.TEXT,
            allowNull: true
        }
    }, {
        tableName: 'payments',
        timestamps: true,
        underscored: true
    });

    // Associations
    Payment.associate = (models) => {
        Payment.belongsTo(models.Reservation, {
            foreignKey: 'reservationId',
            as: 'reservation'
        });
        Payment.belongsTo(models.User, {
            foreignKey: 'userId',
            as: 'user'
        });
    };

    return Payment;
}