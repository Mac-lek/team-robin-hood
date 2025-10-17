const { sequelize, Payment, Reservation, User } = require('../../models');
const dummyService = require('./payment.service');

exports.payForReservation = async (req, res) => {
  try {
    const { id: reservationId } = req.params;
    const { cardNumber, exp, cvc } = req.body;
    const userId = req.userId;

    const reservation = await Reservation.findByPk(reservationId);
    if (!reservation) return res.status(404).json({ message: 'Reservation not found.' });

    if (reservation.paymentStatus === 'paid') {
      return res.status(400).json({ message: 'This reservation has already been paid for.' });
    }

    const amount = reservation.totalCost;
    const currency = 'NGN';

    const paymentIntent = await dummyService.createPaymentIntent({
      amount,
      currency,
      reservationId,
      description: `Payment for reservation ${reservationId}`
    });

    const paymentResult = await dummyService.capturePayment({
      paymentIntentId: paymentIntent.paymentIntentId,
      cardNumber,
      exp,
      cvc
    });

    if (paymentResult.status !== 'succeeded') {
      return res.status(400).json({ message: `Payment failed: ${paymentResult.providerMessage}` });
    }

    // Update reservation and create payment record
    await sequelize.transaction(async (transaction) => {
      await reservation.update({ paymentStatus: 'paid', status: 'confirmed' }, { transaction });

      await Payment.create({
        userId,
        reservationId,
        amount,
        currency,
        paymentIntentId: paymentIntent.paymentIntentId,
        paymentId: paymentResult.paymentId,
        status: paymentResult.status,
        providerMessage: paymentResult.providerMessage
      }, { transaction });
    });

    res.status(200).json({ message: 'Payment processed successfully.', reservation });
  } catch (error) {
    console.error('Error in payForReservation:', error);
    res.status(500).json({ message: 'Payment failed.' });
  }
};

exports.getPaymentHistory = async (req, res) => {
  try {
    const userId = req.userId;
    const payments = await Payment.findAll({
      where: { userId },
      include: [{ model: Reservation, as: 'reservation' }],
      order: [['createdAt', 'DESC']]
    });
    res.json({ payments });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch payment history.' });
  }
};

exports.getAdminAnalytics = async (req, res) => {
  try {
    const totalIncome = await Payment.sum('amount', { where: { status: 'succeeded' } });
    const totalDeposits = await Payment.count({ where: { status: 'succeeded' } });
    const failedPayments = await Payment.count({ where: { status: 'failed' } });

    res.json({
      totalIncome: parseFloat(totalIncome || 0).toFixed(2),
      totalDeposits,
      failedPayments
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch analytics.' });
  }
};