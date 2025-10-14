'use strict';

const { v4: uuidv4 } = require('uuid');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    // --- 1. Ensure Users Exist ---
    await queryInterface.bulkInsert('users', [
      {
        id: 1,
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
      }
    ], { ignoreDuplicates: true });

    // --- 2. Seed Cars (6 cars) with tags ---
    await queryInterface.bulkInsert('cars', [
      {
        id: 1,
        make: 'Toyota',
        model: 'Corolla',
        year: 2020,
        color: 'White',
        mileage: 30000,
        transmission: 'automatic',
        fuel_type: 'gasoline',
        license_plate: 'LAG-T-001',
        vin: 'VIN00000000001',
        daily_rate: 5000.00,
        weekly_rate: 30000.00,
        monthly_rate: 120000.00,
        location: 'Lagos Airport',
        photos: ['https://res.cloudinary.com/demo/image/upload/v1690000000/car1.jpg'],
        description: 'Compact sedan, reliable for city rides.',
        car_type: 'sedan',
        status: 'available',
        user_id: 1,
        tag: 'economy',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        make: 'Honda',
        model: 'Civic',
        year: 2019,
        color: 'Black',
        mileage: 40000,
        transmission: 'manual',
        fuel_type: 'gasoline',
        license_plate: 'LAG-H-002',
        vin: 'VIN00000000002',
        daily_rate: 4500.00,
        weekly_rate: 28000.00,
        monthly_rate: 110000.00,
        location: 'Ikeja',
        photos: ['https://res.cloudinary.com/demo/image/upload/v1690000000/car2.jpg'],
        description: 'Manual drive, great for city use.',
        car_type: 'sedan',
        status: 'reserved',
        user_id: 1,
        tag: 'family',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 3,
        make: 'Tesla',
        model: 'Model 3',
        year: 2021,
        color: 'Red',
        mileage: 15000,
        transmission: 'automatic',
        fuel_type: 'electric',
        license_plate: 'LAG-T-003',
        vin: 'VIN00000000003',
        daily_rate: 15000.00,
        weekly_rate: 90000.00,
        monthly_rate: 360000.00,
        location: 'Victoria Island',
        photos: ['https://res.cloudinary.com/demo/image/upload/v1690000000/car3.jpg'],
        description: 'Electric sedan with autopilot.',
        car_type: 'sedan',
        status: 'available',
        user_id: 1,
        tag: 'lifestyle',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 4,
        make: 'Ford',
        model: 'Explorer',
        year: 2018,
        color: 'Blue',
        mileage: 60000,
        transmission: 'automatic',
        fuel_type: 'diesel',
        license_plate: 'LAG-F-004',
        vin: 'VIN00000000004',
        daily_rate: 7000.00,
        weekly_rate: 42000.00,
        monthly_rate: 160000.00,
        location: 'Lekki',
        photos: ['https://res.cloudinary.com/demo/image/upload/v1690000000/car4.jpg'],
        description: 'Spacious SUV for family trips.',
        car_type: 'suv',
        status: 'unavailable',
        user_id: 1,
        tag: 'family',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 5,
        make: 'Mercedes',
        model: 'C-Class',
        year: 2022,
        color: 'Silver',
        mileage: 10000,
        transmission: 'automatic',
        fuel_type: 'gasoline',
        license_plate: 'LAG-M-005',
        vin: 'VIN00000000005',
        daily_rate: 20000.00,
        weekly_rate: 120000.00,
        monthly_rate: 450000.00,
        location: 'Lagos Airport',
        photos: ['https://res.cloudinary.com/demo/image/upload/v1690000000/car5.jpg'],
        description: 'Luxury sedan with premium features.',
        car_type: 'sedan',
        status: 'available',
        user_id: 1,
        tag: 'luxury',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 6,
        make: 'Toyota',
        model: 'Hiace',
        year: 2017,
        color: 'Grey',
        mileage: 80000,
        transmission: 'manual',
        fuel_type: 'diesel',
        license_plate: 'LAG-T-006',
        vin: 'VIN00000000006',
        daily_rate: 6000.00,
        weekly_rate: 36000.00,
        monthly_rate: 140000.00,
        location: 'Ikeja',
        photos: ['https://res.cloudinary.com/demo/image/upload/v1690000000/car6.jpg'],
        description: 'Passenger van, perfect for group travel.',
        car_type: 'van',
        status: 'maintenance',
        user_id: 1,
        tag: 'business',
        created_at: new Date(),
        updated_at: new Date()
      }
    ], { ignoreDuplicates: true });
  },

  async down (queryInterface, Sequelize) {
    // Delete respecting foreign keys
    await queryInterface.bulkDelete('reservations', null, {}); 
    await queryInterface.bulkDelete('cars', null, {});
    await queryInterface.bulkDelete('users', null, {});
  }
};
