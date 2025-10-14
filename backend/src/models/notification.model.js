'use strict';

module.exports = (sequelize, DataTypes) => {
    const Notification = sequelize.define('Notification', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        type: { 
            type: DataTypes.ENUM('welcome','password_reset','new_reservation','cancellation','payment_failure','reminder','conflict_alert') 
        },
        title: { 
            type: DataTypes.STRING,
            allowNull: false
        },
        message: { 
            type: DataTypes.TEXT,
            allowNull: false
        },
        is_read: { 
            type: DataTypes.BOOLEAN, 
            defaultValue: false 
        },
        sent_via: { 
            type: DataTypes.ENUM('email','sms','push','in_app') 
        },
        sent_at: { 
            type: DataTypes.DATE 
        },
        read_at: { 
            type: DataTypes.DATE 
        }
    }, {
        tableName: 'notifications',
        timestamps: true,
        underscored: true
    });

    // Associations
    Notification.associate = (models) => {
        Notification.belongsTo(models.User, {
            foreignKey: 'userId',
            as: 'user'
        });
        Notification.belongsTo(models.Reservation, {
            foreignKey: 'reservationId',
            as: 'reservation'
        });
    };

    return Notification;
};