const { Op } = require('sequelize'); 
const { Payment, User, Reservation } = require('../../models');
const dummyService = require('./payment.service');
const { publishPaymentSuccess, publishPaymentFailure } = require('../notifications/notificationPublisher');


exports.payForReservation = async (req, res) => {
  try {
    const { id: reservationId } = req.params;
    const { cardNumber, exp, cvc } = req.body;
    const userId = req.user.id;

    const reservation = await Reservation.findOne({
      where: {
          id: reservationId,
          userId: userId,
          status: { [Op.in]: ['pending', 'soft'] }
      }
    });    

        
    if (!reservation) {
		const existing = await Reservation.findByPk(reservationId);
		if (existing && existing.status === 'confirmed' && existing.paymentStatus === 'paid') {
			return res.status(400).json({ message: 'This reservation has already been paid and confirmed.' });
		}
		return res.status(404).json({ message: 'Reservation not found or not payable.' });
	}

	if (reservation.paymentStatus === 'paid' && reservation.status === 'confirmed') {
      return res.status(400).json({ message: 'This reservation has already been paid for and confirmed.' });
    }

     // 2️⃣ Check if there’s already a processing payment
    const existingPayment = await Payment.findOne({
      where: {
        reservationId,
        userId,
      },
	  order: [['createdAt', 'DESC']],

    });

	if (existingPayment) {
      if (existingPayment.status === 'processing') {
		return res.status(202).json({
		message: 'Payment is already processing. Please wait for confirmation.',
		paymentId: existingPayment.id,
		status: 'processing'
		});
	}

  // Update payment and reservation on success
    await payment.update({ status: 'succeeded', providerMessage: 'Payment confirmed.' });
    await Reservation.update(
      { status: 'confirmed', paymentStatus: 'paid' },
      { where: { id: reservationId } }
    );

    //Send success email notification
    await publishPaymentSuccess({
      firstName: req.user.firstName,
      email: req.user.email,
      amount,
      reservationId,
      userId,
      carDetails: reservation.carDetails || {}, // optional — can fetch car model data if linked
      paymentDate: new Date().toLocaleString()
    });

	if (existingPayment.status === 'succeeded') {
		return res.status(400).json({
		message: 'This reservation has already been successfully paid for.'
		});
	}

	// If it failed, we allow retry
	console.log(`Retrying payment for reservation ${reservationId} after previous failure.`);
	}

	
    const amount = reservation.totalCost;
    const currency = 'NGN';

    // Create new payment
    const payment = await Payment.create({
      userId,
      reservationId,
      amount,
      currency,
      status: 'processing',
      providerMessage: 'Payment initiated by user.'
    });

    const paymentIntent = await dummyService.createPaymentIntent({ 
		amount, 
		currency, 
		reservationId, 
		description: `Reservation #${reservationId}`
	});
    await payment.update({ paymentIntentId: paymentIntent.paymentIntentId });
    
    await dummyService.capturePayment({
      paymentIntentId: paymentIntent.paymentIntentId,
      cardNumber,
      exp,
      cvc
    });

    
    return res.status(202).json({
      message: 'Payment is being processed. You will be notified upon confirmation.',
      paymentId: payment.id,
      status: 'processing'
    });
	
  } catch (error) {
    console.error('Error in payForReservation:', error);

    // Handle failed payment 
    if (payment) {
      await payment.update({
        status: 'failed',
        providerMessage: error.message
      });

      // Send email notification about failure
      await publishPaymentFailure({
        firstName: req.user.firstName,
        email: req.user.email,
        amount: payment.amount,
        reservationId: payment.reservationId,
        userId: req.user.id,
        failureReason: error.message
      });
    }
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