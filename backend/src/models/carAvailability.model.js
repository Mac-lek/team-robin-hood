'use strict';

module.exports = (sequelize, DataTypes) => {
    const CarAvailability = sequelize.define('CarAvailability', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        date: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        isAvailable: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true
        },
        reason: {
            type: DataTypes.STRING,
            allowNull: true
        },
        notes: {
            type: DataTypes.TEXT,
            allowNull: true
        },
    }, {
        tableName: 'car_availabilities',
        timestamps: true,
        underscored: true
    });

    // Associations
    CarAvailability.associate = (models) => {
        CarAvailability.belongsTo(models.Car, {
            foreignKey: 'carId',
            as: 'car'
        });
    };

    return CarAvailability;
};