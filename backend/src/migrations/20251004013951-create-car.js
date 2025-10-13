'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('cars', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      make: {
        type: Sequelize.STRING,
        allowNull: false
      },
      model: {
        type: Sequelize.STRING,
        allowNull: false
      },
      year: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      color: { // Mapped from model.color
        type: Sequelize.STRING,
        allowNull: false
      },
      mileage: { // Mapped from model.mileage
        type: Sequelize.INTEGER,
        allowNull: false
      },
      transmission: { // Mapped from model.transmission
        type: Sequelize.ENUM('automatic', 'manual'),
        allowNull: false
      },
      fuel_type: { // Mapped from model.fuelType
        type: Sequelize.ENUM('gasoline', 'diesel', 'electric', 'hybrid', 'other'),
        allowNull: false
      },
      license_plate: { // Mapped from model.licensePlate
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },
      vin: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },
      daily_rate: { // Mapped from model.dailyRate
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      weekly_rate: { // Mapped from model.weeklyRate (MISSING COLUMN!)
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      monthly_rate: { // Mapped from model.monthlyRate (MISSING COLUMN!)
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      location: {
        type: Sequelize.STRING,
        allowNull: false
      },
      photos: { // Mapped from model.photos
        type: Sequelize.ARRAY(Sequelize.STRING), // Array of image URLs
        allowNull: true
      },
      description: { // Mapped from model.description
        type: Sequelize.TEXT,
        allowNull: true
      },
      car_type: { // Mapped from model.carType
        type: Sequelize.ENUM('sedan', 'suv', 'truck', 'coupe', 'convertible', 'van', 'wagon', 'other'),
        allowNull: false
      },
      status: {
        type: Sequelize.ENUM('available', 'reserved', 'unavailable', 'maintenance'),
        defaultValue: 'available'
      },
      user_id: { // Mapped from model.userId
        type: Sequelize.INTEGER,
        allowNull: true,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('cars');
  }
};
