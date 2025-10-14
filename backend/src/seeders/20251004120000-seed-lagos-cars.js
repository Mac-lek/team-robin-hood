'use strict';

const { v4: uuidv4 } = require('uuid');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    // --- Seed Cars with "Lagos" variations in location ---
    await queryInterface.bulkInsert('cars', [
      {
        id: 10,
        make: 'Hyundai',
        model: 'Elantra',
        year: 2021,
        color: 'Silver',
        mileage: 22000,
        transmission: 'automatic',
        fuel_type: 'gasoline',
        license_plate: 'LAG-H-010',
        vin: 'VIN00000000010',
        daily_rate: 4500.00,
        weekly_rate: 27000.00,
        monthly_rate: 100000.00,
        location: 'Lagos Mainland',
        car_type: 'sedan',
        status: 'available',
        user_id: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 11,
        make: 'Kia',
        model: 'Sportage',
        year: 2020,
        color: 'Black',
        mileage: 30000,
        transmission: 'automatic',
        fuel_type: 'gasoline',
        license_plate: 'LAG-K-011',
        vin: 'VIN00000000011',
        daily_rate: 6000.00,
        weekly_rate: 36000.00,
        monthly_rate: 120000.00,
        location: 'Victoria Island, Lagos',
        car_type: 'suv',
        status: 'available',
        user_id: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 12,
        make: 'Ford',
        model: 'Focus',
        year: 2019,
        color: 'Red',
        mileage: 40000,
        transmission: 'manual',
        fuel_type: 'gasoline',
        license_plate: 'LAG-F-012',
        vin: 'VIN00000000012',
        daily_rate: 4000.00,
        weekly_rate: 24000.00,
        monthly_rate: 95000.00,
        location: 'lagos Airport',
        car_type: 'hatchback',
        status: 'available',
        user_id: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
    ], { ignoreDuplicates: true });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('cars', {
      id: { [Sequelize.Op.in]: [10, 11, 12] }
    }, {});
  }
};
