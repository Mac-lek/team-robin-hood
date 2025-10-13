const { Reservation, Car } = require('../../models');
const { Op } = require('sequelize');

exports.getSummaryReport = async (req, res) => {
  try {
    const ownerId = req.user.id;

    const totalCars = await Car.count({ where: { ownerId } });
    const totalReservations = await Reservation.count({
      include: { model: Car, where: { ownerId } },
    });
    const totalRevenue = await Reservation.sum('totalCost', {
      include: { model: Car, where: { ownerId } },
    });

    res.json({ totalCars, totalReservations, totalRevenue });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch summary report' });
  }
};

exports.getRevenueReport = async (req, res) => {
  try {
    const ownerId = req.user.id;

    const revenueByMonth = await Reservation.findAll({
      attributes: [
        [sequelize.fn('DATE_TRUNC', 'month', sequelize.col('startDate')), 'month'],
        [sequelize.fn('SUM', sequelize.col('totalCost')), 'totalRevenue'],
      ],
      include: { model: Car, where: { ownerId } },
      group: ['month'],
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
    const ownerId = req.user.id;

    const bookingsByMonth = await Reservation.findAll({
      attributes: [
        [sequelize.fn('DATE_TRUNC', 'month', sequelize.col('startDate')), 'month'],
        [sequelize.fn('COUNT', sequelize.col('id')), 'totalBookings'],
      ],
      include: { model: Car, where: { ownerId } },
      group: ['month'],
      order: [['month', 'ASC']],
    });

    res.json(bookingsByMonth);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch bookings report' });
  }
};