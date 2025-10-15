
'use strict';
const { faker } = require('@faker-js/faker');

module.exports = {
  async up (queryInterface, Sequelize) {
    const carsData = [];
    const carMakesAndModels = [
        { make: 'Toyota', model: 'Camry', type: 'sedan', tag: 'economy' },
        { make: 'Honda', model: 'CR-V', type: 'suv', tag: 'family' },
        { make: 'Ford', model: 'Mustang', type: 'coupe', tag: 'lifestyle' },
        { make: 'Tesla', model: 'Model S', type: 'sedan', tag: 'luxury' },
        { make: 'Mercedes-Benz', model: 'C-Class', type: 'sedan', tag: 'business' },
        { make: 'BMW', model: 'X5', type: 'suv', tag: 'luxury' },
        { make: 'Kia', model: 'Seltos', type: 'suv', tag: 'family' },
        { make: 'Hyundai', model: 'Elantra', type: 'sedan', tag: 'economy' },
        { make: 'Lexus', model: 'RX', type: 'suv', tag: 'luxury' },
        { make: 'Ford', model: 'F-150', type: 'truck', tag: 'lifestyle' }
    ];
    
    // Create 10 cars
    for (let i = 0; i < 10; i++) {
        const carDetails = carMakesAndModels[i];
        carsData.push({
            make: carDetails.make,
            model: carDetails.model,
            year: faker.number.int({ min: 2018, max: 2024 }),
            color: faker.vehicle.color(),
            license_plate: faker.vehicle.vrm(),
            vin: faker.vehicle.vin(),
            mileage: faker.number.int({ min: 5000, max: 80000 }),
            transmission: faker.helpers.arrayElement(['automatic', 'manual']),
            fuel_type: faker.helpers.arrayElement(['gasoline', 'hybrid', 'electric']),
            daily_rate: faker.commerce.price({ min: 50, max: 300 }),
            location: 'Lagos',
            // IMPORTANT: Use placeholder URLs for photos in seeders.
            // Do not call Cloudinary uploads here.
            photos: [
              `https://placehold.co/600x400/cccccc/000000?text=${carDetails.make}`,
              `https://placehold.co/600x400/a7a7a7/000000?text=${carDetails.model}`
            ],
            description: `A reliable and stylish ${carDetails.make} ${carDetails.model}. Perfect for navigating the city in comfort.`,
            // Rules must be a JSON object (or stringified JSON)
            rules: JSON.stringify({
                'no-smoking': true,
                'pets-allowed': 'small pets only',
                'mileage-limit': '200 km/day'
            }),
            car_type: carDetails.type,
            status: 'available',
            tag: carDetails.tag,
            // You can associate cars with a user if needed, e.g., userId: 1
            user_id: null,
            created_at: new Date(),
            updated_at: new Date()
        });
    }

    // Special case: Add one car under maintenance to test filtering
    carsData.push({
        make: 'Peugeot', model: '301', year: 2017, color: 'Silver',
        license_plate: 'MAINT-001', vin: faker.vehicle.vin(), mileage: 95000,
        transmission: 'automatic', fuel_type: 'gasoline', daily_rate: 40, location: 'Lagos',
        photos: ['https://placehold.co/600x400/ff0000/ffffff?text=Maintenance'],
        description: 'This car is currently undergoing maintenance.',
        rules: JSON.stringify({}), car_type: 'sedan', status: 'maintenance', tag: 'economy',
        user_id: null, created_at: new Date(), updated_at: new Date()
    });

    await queryInterface.bulkInsert('cars', carsData, {});
  },

  async down (queryInterface, Sequelize) {
    // This will remove all entries from the cars table
    await queryInterface.bulkDelete('cars', null, {});
  }
};