const { Reservation, Car, sequelize } = require('../../models'); // Ensure sequelize is imported correctly
const { Op } = require('sequelize');

exports.getSummaryReport = async (req, res) => {
  try {
    const userId = req.user.id; // Use the userId to filter cars

    const totalCars = await Car.count({ where: { userId } });
    const totalReservations = await Reservation.count({
      include: { model: Car, as: 'car', where: { userId } }, // Use correct alias
    });
    const totalRevenue = await Reservation.sum('total_cost', {
      where: { '$car.user_id$': userId }, // Filter by userId
      include: [{ model: Car, as: 'car', attributes: [] }], // Exclude car attributes
    });

    res.json({ totalCars, totalReservations, totalRevenue });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch summary report' });
  }
};

exports.getRevenueReport = async (req, res) => {
  try {
    const userId = req.user.id;

    const revenueByMonth = await Reservation.findAll({
      attributes: [
        [sequelize.fn('DATE_TRUNC', 'month', sequelize.col('Reservation.start_date')), 'month'], // Fully qualify column
        [sequelize.fn('SUM', sequelize.col('Reservation.total_cost')), 'totalRevenue'], // Fully qualify column
      ],
      include: { model: Car, as: 'car', where: { userId } }, // Use correct alias
      group: [
        'month',
        'car.id',
        'car.make',
        'car.model',
        'car.year',
        'car.color',
        'car.mileage',
        'car.transmission',
        'car.fuel_type',
        'car.daily_rate',
        'car.weekly_rate',
        'car.monthly_rate',
        'car.location',
        'car.photos',
        'car.description',
        'car.rules',
        'car.car_type',
        'car.status',
        'car.tag',
        'car.user_id',
      ], // Add all non-aggregated columns
      order: [['month', 'ASC']],
    });

    res.json(revenueByMonth);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch revenue report' });
  }
};

exports.getBookingsReport = async (req, res) => {
  try {
    const userId = req.user.id;

    const bookingsByMonth = await Reservation.findAll({
      attributes: [
        [sequelize.fn('DATE_TRUNC', 'month', sequelize.col('Reservation.start_date')), 'month'], // Fully qualify column
        [sequelize.fn('COUNT', sequelize.col('Reservation.id')), 'totalBookings'], // Fully qualify column
      ],
      include: { model: Car, as: 'car', where: { userId } }, // Use correct alias
      group: [
        'month',
        'car.id',
        'car.make',
        'car.model',
        'car.year',
        'car.color',
        'car.mileage',
        'car.transmission',
        'car.fuel_type',
        'car.daily_rate',
        'car.weekly_rate',
        'car.monthly_rate',
        'car.location',
        'car.photos',
        'car.description',
        'car.rules',
        'car.car_type',
        'car.status',
        'car.tag',
        'car.user_id',
      ], // Add all non-aggregated columns
      order: [['month', 'ASC']],
    });

    res.json(bookingsByMonth);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch bookings report' });
  }
};