"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("cars", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      make: { type: Sequelize.STRING, allowNull: false },
      model: { type: Sequelize.STRING, allowNull: false },
      year: { type: Sequelize.INTEGER, allowNull: false },
      color: { type: Sequelize.STRING, allowNull: false },
      licensePlate: { type: Sequelize.STRING, allowNull: false, unique: true },
      vin: { type: Sequelize.STRING, allowNull: false, unique: true },
      mileage: { type: Sequelize.INTEGER, allowNull: false },
      transmission: { type: Sequelize.ENUM("automatic", "manual"), allowNull: false },
      fuelType: { type: Sequelize.ENUM("gasoline", "diesel", "electric", "hybrid", "other"), allowNull: false },
      dailyRate: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
      weeklyRate: { type: Sequelize.DECIMAL(10, 2), allowNull: true },
      monthlyRate: { type: Sequelize.DECIMAL(10, 2), allowNull: true },
      location: { type: Sequelize.STRING, allowNull: false },
      photos: { type: Sequelize.ARRAY(Sequelize.STRING), allowNull: true },
      description: { type: Sequelize.TEXT, allowNull: true },
      carType: { 
        type: Sequelize.ENUM("sedan","suv","truck","coupe","convertible","van","wagon","other"),
        allowNull: false
      },
      status: { 
        type: Sequelize.ENUM("available", "reserved", "unavailable", "maintenance"),
        defaultValue: "available"
      },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn("NOW") },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn("NOW") }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("cars");
  }
};
