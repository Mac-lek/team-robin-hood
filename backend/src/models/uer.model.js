'use strict';

module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define('User', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        firstName: {
            type: DataTypes.STRING,
            allowNull: false
        },
        lastName: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true
            }
        },
        password_hash: {
            type: DataTypes.STRING,
            allowNull: false
        },
        phoneNumber: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },

        dateOfBirth: {
            type: DataTypes.DATEONLY,
            allowNull: true
        },
        driverLicenseNumber: {
            type: DataTypes.STRING,
            allowNull: true,
            unique: true
        },
        address: {
            type: DataTypes.STRING,
            allowNull: true
        },
        accountType: {
            type: DataTypes.ENUM('customer', 'admin'),
            allowNull: false,
            defaultValue: 'customer'
        },
        isVerified: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        }
    }, {
        tableName: 'users',
        timestamps: true,
        underscored: true
    });

    // Associations
    // User.associate = (models) => {
    //     // the admin/owner associations
    //     User.hasMany(models.Car, { foreignKey: 'owner_id', as: 'ownedCars' });

    //     // customer association
    //     User.hasMany(models.Reservation, { 
    //         foreignKey: 'customer_id', 
    //         as: 'customerReservations'
    //     });
    //     User.hasMany(models.Payment, {
    //         foreignKey: 'customer_id',
    //         as: 'customerPayments'
    //     });
    //     User.hasMany(models.Reviews, {
    //         foreignKey: 'customer_id',
    //         as: 'customerReviews'
    //     });

    //     // both the owner and customer
    //     User.hasMany(models.Notification, {
    //         foreignKey: 'user_id',
    //         as: 'notifications'
    //     });
    // };
    return User;
};
