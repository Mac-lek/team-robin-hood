'use strict';

const { v4: uuidv4 } = require('uuid');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    // --- 1. Seed Users ---
    await queryInterface.bulkInsert('users', [
      {
        id: 1, // The Primary Account Holder (Used for firm reservations and overrides)
        supabase_id: uuidv4(),
        first_name: 'Admin',
        last_name: 'User',
        email: 'admin@firm.com',
        phone_number: '1111111111',
        driver_license_number: 'A000000',
        account_type: 'customer',
        is_verified: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2, // The Guest Placeholder User (Used for Soft Reservations)
        supabase_id: uuidv4(),
        first_name: 'Guest',
        last_name: 'Soft',
        email: 'soft.guest@test.com',
        phone_number: '2222222222',
        driver_license_number: 'B000000',
        account_type: 'customer',
        is_verified: false,
        created_at: new Date(),
        updated_at: new Date()
      },
    ], { ignoreDuplicates: true });

    // --- 2. Seed Cars ---
    await queryInterface.bulkInsert('cars', [
      {
        id: 1, // Car A: Conflict Target (Will have a CONFIRMED reservation)
        make: 'Toyota',
        model: 'Camry',
        year: 2020,
        color: 'White', 
        mileage: 35000, 
        transmission: 'automatic', 
        fuel_type: 'gasoline',
        license_plate: 'LAG-T-001',
        vin: 'VIN00000000001',
        daily_rate: 5000.00,
        location: 'Lagos Airport',
        car_type: 'sedan',
        status: 'available',
        user_id: 1, 
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2, // Car B: Override Target (Will have a SOFT reservation)
        make: 'Honda',
        model: 'Pilot',
        year: 2022,
        color: 'Blue',
        mileage: 15000,
        transmission: 'automatic',
        fuel_type: 'gasoline',
        license_plate: 'LAG-H-002',
        vin: 'VIN00000000002',
        daily_rate: 7000.00,
        location: 'Ikeja',
        car_type: 'suv',
        status: 'available',
        user_id: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 3, // Car C: Always Available (For successful clean tests)
        make: 'Nissan',
        model: 'Micra',
        year: 2021,
        color: 'Blue',
        mileage: 15000,
        transmission: 'automatic',
        fuel_type: 'gasoline',
        license_plate: 'LAG-N-003',
        vin: 'VIN00000000003',
        daily_rate: 3000.00,
        location: 'Victoria Island',
        car_type: 'sedan',
        status: 'available',
        user_id: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
    ], { ignoreDuplicates: true });
  },

  async down (queryInterface, Sequelize) {
    // Note: Order matters for deletion due to foreign key constraints
    await queryInterface.bulkDelete('reservations', null, {}); 
    await queryInterface.bulkDelete('cars', null, {});
    await queryInterface.bulkDelete('users', null, {});
  }
};
