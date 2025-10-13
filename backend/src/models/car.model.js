'use strict';
const { Op, literal } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    const Car = sequelize.define('Car', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        make: {
            type: DataTypes.STRING,
            allowNull: false
        },
        model: {
            type: DataTypes.STRING,
            allowNull: false
        },
        year: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        color: {
            type: DataTypes.STRING,
            allowNull: false
        },
        licensePlate: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        vin: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        mileage: {
            type: DataTypes.INTEGER,    
            allowNull: false
        },
        transmission: {
            type: DataTypes.ENUM('automatic', 'manual'),
            allowNull: false
        },
        fuelType: {
            type: DataTypes.ENUM('gasoline', 'diesel', 'electric', 'hybrid', 'other'),
            allowNull: false
        },
        dailyRate: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false
        },
        weeklyRate: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: true
        },
        monthlyRate: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: true
        }, 
        location: {
            type: DataTypes.STRING,
            allowNull: false
        },
        photos: {
            type: DataTypes.ARRAY(DataTypes.STRING), // Array of image URLs
            allowNull: true
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        rules: {
            type: DataTypes.JSONB,
            allowNull: true,
        },
        carType: {
            type: DataTypes.ENUM('sedan', 'suv', 'hatchback', 'truck', 'coupe', 'convertible', 'van', 'wagon', 'other'),
            allowNull: false
        },
        status: {
            type: DataTypes.ENUM('available', 'unavailable', 'maintenance'),
            defaultValue: 'available'
        },
        tag: {
            type: DataTypes.ENUM('economy', 'business', 'luxury', 'family', 'lifestyle'),
            allowNull: false,
            defaultValue: 'economy'
        },
    }, {
        tableName: 'cars',
        timestamps: true,
        underscored: true,
        defaultScope: {
            attributes: { exclude: ['vin', 'licensePlate', 'createdAt', 'updatedAt'] }
        },

        scopes: {
            availableIn(startDate, endDate) {
                return {
                    where: {
                        [Op.and]: [
                            // 1. The car should not be in maintenance or manually disabled
                            { status: 'available' },

                            // 2. The car must NOT have conflicting reservations
                            literal(`
                                NOT EXISTS (
                                    SELECT 1 
                                    FROM reservations AS r
                                    WHERE
                                        r.car_id = "Car"."id"
                                        AND r.status IN ('confirmed', 'pending')
                                        AND (
                                            r.start_date, r.end_date
                                        ) OVERLAPS (
                                            '${startDate}'::DATE, '${endDate}'::DATE
                                        )
                                )
                            `)
                        ]
                    }
                };
            }
        }
    });

    // Associations
    Car.associate = (models) => {
        Car.belongsTo(models.User, {
            foreignKey: 'userId',
            as: 'owner'
        });
        Car.hasMany(models.Reservation, {
            foreignKey: 'carId',
            as: 'reservations'
        });
    //     Car.hasMany(models.Review, {
    //         foreignKey: 'carId',
    //         as: 'reviews'
    //     });
        Car.hasMany(models.CarAvailability, {
            foreignKey: 'carId',
            as: 'availability'
        });
    };

    return Car;
};