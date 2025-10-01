'use strict';

module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define('User', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        supabaseId: {
            type: DataTypes.UUID,
            allowNull: false,
            unique: true,
            field: 'supabase_id'   // maps camelCase → snake_case
        },
        firstName: {
            type: DataTypes.STRING,
            allowNull: false,
            field: 'first_name'
        },
        lastName: {
            type: DataTypes.STRING,
            allowNull: false,
            field: 'last_name'
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true
            }
        },
        // passwordHash: {
        //     type: DataTypes.STRING,
        //     allowNull: true,
        //     field: 'password_hash'
        // },
        phoneNumber: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            field: 'phone_number'
        },
        dateOfBirth: {
            type: DataTypes.DATEONLY,
            allowNull: true,
            field: 'date_of_birth'
        },
        driverLicenseNumber: {
            type: DataTypes.STRING,
            allowNull: true,
            unique: true,
            field: 'driver_license_number'
        },
        address: {
            type: DataTypes.STRING,
            allowNull: true
        },
        emergencyContact: {
            type: DataTypes.STRING,
            allowNull: false,
            field: 'emergency_contact'
        },
        accountType: {
            type: DataTypes.ENUM('customer', 'admin'),
            allowNull: false,
            defaultValue: 'customer',
            field: 'account_type'
        },
        isVerified: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
            field: 'is_verified'
        }
    }, {
        tableName: 'users',
        timestamps: true,
        underscored: true
    });

    // Associations
    User.associate = (models) => {
        User.hasMany(models.Car, { foreignKey: 'owner_id', as: 'ownedCars' });

        User.hasMany(models.Reservation, { 
            foreignKey: 'customer_id', 
            as: 'customerReservations'
        });

        User.hasMany(models.Payment, {
            foreignKey: 'customer_id',
            as: 'customerPayments'
        });

        User.hasMany(models.Review, {
            foreignKey: 'customer_id',
            as: 'customerReviews'
        });

        User.hasMany(models.Notification, {
            foreignKey: 'user_id',
            as: 'notifications'
        });
    };

    return User;
};
