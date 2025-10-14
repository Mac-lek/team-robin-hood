'use strict';

const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  // Ensure we return the date part only (YYYY-MM-DD) for DATEONLY columns
  return result.toISOString().split('T')[0]; 
};

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
   // --- Date Setup ---
    const TODAY = new Date();
    const NEXT_WEEK = addDays(TODAY, 7);
    const NEXT_WEEK_END = addDays(TODAY, 10);
    const NEXT_MONTH = addDays(TODAY, 30);
    const NEXT_MONTH_END = addDays(NEXT_MONTH, 5);
    
    await queryInterface.bulkInsert('reservations', [
      
      // SCENARIO 1: Confirmed Reservation (Tests Conflict Check on Car 1)
      // Any attempt to book Car 1 between NEXT_WEEK and NEXT_WEEK_END should fail.
      {
        user_id: 1, // Firm User
        car_id: 1, // Blocks Car A
        reservation_type: 'personal_account',
        start_date: NEXT_WEEK,
        end_date: NEXT_WEEK_END,
        status: 'confirmed',
        total_cost: 15000.00, // 3 days @ 5000/day
        total_days: 3,
        payment_status: 'paid',
        pickup_location: 'Lagos Airport',
        dropoff_location: 'Lagos Airport',
        created_at: TODAY,
        updated_at: TODAY,
      },
      
      // SCENARIO 2: Soft Reservation (Tests Override Check on Car 2)
      // An authenticated user booking Car 2 on these dates should cancel this reservation.
      {
        user_id: 2, // Guest Placeholder User
        car_id: 2, // Blocks Car B softly
        guest_id: 'soft-guest-abc',
        reservation_type: 'guest',
        start_date: NEXT_MONTH,
        end_date: NEXT_MONTH_END,
        status: 'soft',
        expires_at: new Date(Date.now() + 60000 * 30), // Expires in 30 minutes
        total_cost: 35000.00, // 5 days @ 7000/day
        total_days: 5,
        payment_status: 'unpaid',
        pickup_location: 'Ikeja',
        dropoff_location: 'Ikeja',
        created_at: TODAY,
        updated_at: TODAY,
      },
      
      // SCENARIO 3: Completed Reservation (Tests 'completed' status is ignored in availability)
      {
        user_id: 1, 
        car_id: 3, // On Car C (Available)
        reservation_type: 'personal_account',
        start_date: addDays(TODAY, -10),
        end_date: addDays(TODAY, -5),
        status: 'canceled',
        total_cost: 0.00,
        total_days: 5,
        payment_status: 'refunded',
        pickup_location: 'Lagos Airport',
        dropoff_location: 'Lagos Airport',
        created_at: addDays(TODAY, -15),
        updated_at: addDays(TODAY, -15),
      }

    ], {});
  },

  async down (queryInterface, Sequelize) {
    // Only delete the data inserted by this seeder (leaving base users/cars intact)
    // However, since we defined the DOWN in the base seeder to clean everything,
    // we'll just delete the reservation records here.
    await queryInterface.bulkDelete('reservations', null, {});
  }
};
