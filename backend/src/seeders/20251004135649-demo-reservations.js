'use strict';

const { v4: uuidv4 } = require('uuid');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    // --- 1. Users ---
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
      },
      {
        id: 2,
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
      }
    ], { ignoreDuplicates: true });

    // --- 2. Cars (6 cars) ---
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
        location: 'Lagos Airport',
        photos: ['https://res.cloudinary.com/demo/image/upload/v1690000000/car1.jpg'],
        description: 'Compact sedan, reliable for city rides.',
        car_type: 'sedan',
        status: 'available',
        user_id: 1,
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
        location: 'Ikeja',
        photos: ['https://res.cloudinary.com/demo/image/upload/v1690000000/car2.jpg'],
        description: 'Manual drive, great for city use.',
        car_type: 'sedan',
        status: 'reserved',
        user_id: 1,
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
        location: 'Victoria Island',
        photos: ['https://res.cloudinary.com/demo/image/upload/v1690000000/car3.jpg'],
        description: 'Electric sedan with autopilot.',
        car_type: 'sedan',
        status: 'available',
        user_id: 1,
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
        location: 'Lekki',
        photos: ['https://res.cloudinary.com/demo/image/upload/v1690000000/car4.jpg'],
        description: 'Spacious SUV for family trips.',
        car_type: 'suv',
        status: 'unavailable',
        user_id: 1,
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
        location: 'Lagos Airport',
        photos: ['https://res.cloudinary.com/demo/image/upload/v1690000000/car5.jpg'],
        description: 'Luxury sedan with premium features.',
        car_type: 'sedan',
        status: 'available',
        user_id: 1,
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
        location: 'Ikeja',
        photos: ['https://res.cloudinary.com/demo/image/upload/v1690000000/car6.jpg'],
        description: 'Passenger van, perfect for group travel.',
        car_type: 'van',
        status: 'maintenance',
        user_id: 1,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], { ignoreDuplicates: true });

    // --- 3. Reservations ---
    await queryInterface.bulkInsert('reservations', [
      {
        id: 1,
        reservation_type: 'personal_account',
        start_date: '2025-11-10',
        end_date: '2025-11-15',
        status: 'confirmed',
        expires_at: null,
        total_cost: 25000.00,
        payment_status: 'paid',
        pickup_location: 'Lagos Airport',
        dropoff_location: 'Ikeja',
        total_days: 5,
        car_id: 1,
        user_id: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        reservation_type: 'guest',
        start_date: '2025-11-12',
        end_date: '2025-11-14',
        status: 'pending',
        expires_at: new Date(Date.now() + 30*60000), // 30 min window
        total_cost: 9000.00,
        payment_status: 'unpaid',
        pickup_location: 'Ikeja',
        dropoff_location: 'Ikeja',
        total_days: 2,
        car_id: 2,
        user_id: 2,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 3,
        reservation_type: 'personal_account',
        start_date: '2025-12-01',
        end_date: '2025-12-05',
        status: 'canceled',
        expires_at: null,
        total_cost: 20000.00,
        payment_status: 'refunded',
        pickup_location: 'Victoria Island',
        dropoff_location: 'Victoria Island',
        total_days: 4,
        car_id: 3,
        user_id: 1,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 4,
        reservation_type: 'guest',
        start_date: '2025-11-20',
        end_date: '2025-11-22',
        status: 'soft',
        expires_at: new Date(Date.now() + 30*60000),
        total_cost: 10000.00,
        payment_status: 'unpaid',
        pickup_location: 'Lagos Airport',
        dropoff_location: 'Lagos Airport',
        total_days: 2,
        car_id: 5,
        user_id: 2,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], { ignoreDuplicates: true });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('reservations', null, {}); 
    await queryInterface.bulkDelete('cars', null, {});
    await queryInterface.bulkDelete('users', null, {});
  }
};
