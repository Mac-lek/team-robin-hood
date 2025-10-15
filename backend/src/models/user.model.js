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
            allowNull: true,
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
        passwordHash: {
            type: DataTypes.STRING,
            allowNull: true,
            field: 'password_hash'
        },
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
            allowNull: true,
            field: 'emergency_contact'
        },
        refreshTokenHash: {
            type: DataTypes.STRING,
            allowNull: true,
            field: 'refresh_token_hash'
        },
        lastLoginAt: {
            type: DataTypes.DATE,
            allowNull: true,
            field: 'last_login_at'
        },
        accountType: {
            type: DataTypes.ENUM('customer', 'admin', 'guest'),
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
        underscored: true,
        defaultScope: {
            attributes: {
                exclude: [
                    'supabaseId',
                    'passwordHash',
                    'refreshTokenHash',
                    'createdAt',
                    'updatedAt'
                ]
            }
        },
        scopes: {
            withSecrets: {
                attributes: { include: ['passwordHash', 'refreshTokenHash', 'supabaseId'] }
            }
        }
    });
    // Associations
    User.associate = (models) => {
        User.hasMany(models.Car, { foreignKey: 'userId', as: 'ownedCars' });

        User.hasMany(models.Reservation, {
            foreignKey: 'userId',
            as: 'customerReservations'
        });

        User.hasMany(models.Payment, {
            foreignKey: 'userId',
            as: 'customerPayments'
        });

        User.hasMany(models.Review, {
            foreignKey: 'userId',
            as: 'customerReviews'
        });

        User.hasMany(models.Notification, {
            foreignKey: 'userId',
            as: 'notifications'
        });
    };

    return User;
};
