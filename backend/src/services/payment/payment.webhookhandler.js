const { sequelize, Payment, Reservation } = require("../../models");
const redisClient = require("../../config/redisConfig");

exports.handleWebhook = async (req, res) => {
  console.log("Headers:", req.headers);
  console.log("Body received:", req.body);

  if (!req.body) {
    return res.status(400).json({ message: "No body received" });
  }
  const { type, data } = req.body;
    console.log("Type:", type, "Data:", data);

  const { paymentIntentId, paymentId } = data;
  try {
    const payment = await Payment.findOne({ where: { paymentIntentId } });
    if (!payment) {
      console.warn(`Webhook received for unknown paymentIntentId: ${paymentIntentId}`);
      return res.sendStatus(200);
    }
    if (payment.status !== 'processing') {
      console.log(`Webhook for payment ${payment.id} already processed. Status: ${payment.status}`);
      return res.sendStatus(200);
    }
    switch (type) {
      case 'payment.succeeded': {
        const reservation = await Reservation.findByPk(payment.reservationId);
        if (!reservation) {
          console.error(`CRITICAL ERROR: Reservation (ID: ${payment.reservationId}) not found for a successful payment!`);
          return res.sendStatus(500);
        }

        // Use a transaction to ensure both the Reservation and Payment are updated together.
        await sequelize.transaction(async (t) => {
          // Update the reservation to its final, confirmed state.
          await reservation.update({
            status: 'confirmed',
            paymentStatus: 'paid',
            expiresAt: null // The reservation is now permanent, so remove the expiry.
          }, { transaction: t });

          // Update our payment record with the final status from the provider.
          await payment.update({
              status: 'succeeded',
              paymentId: paymentId, // Store the final charge ID from the provider.
              providerMessage: 'Payment confirmed via webhook.'
          }, { transaction: t });
        });

        // Post-Confirmation Actions
        // Update the cache with the now-confirmed reservation data.
        try {
          const cacheKey = `reservation:${reservation.id}`;
          // Set a long-term expiry, lasting until the reservation is over.
          const cacheExpirySeconds = (new Date(reservation.endDate).getTime() - Date.now()) / 1000;
          
          // Overwrite any old 'pending' or 'soft' cache entry.
          await redisClient.set(
              cacheKey,
              JSON.stringify(reservation.toJSON()),
              { EX: Math.round(cacheExpirySeconds) }
          );

          // Invalidate any cached lists of reservations for this user.
          const listCacheKeys = await redisClient.keys(`user:${reservation.userId}:reservations:*`);
          if (listCacheKeys.length > 0) {
              await redisClient.del(listCacheKeys);
          }
        } catch (cacheError) {
            console.error("Webhook failed to update cache:", cacheError);
        }

        // B. Send a confirmation email to the user.
        // sendConfirmationEmail(reservation.userId, reservation.id);
        
        break;
      }

      case 'payment.failed': {
          // If payment failed, update our record to reflect that.
          await payment.update({
              status: 'failed',
              paymentId: paymentId,
              providerMessage: data.providerMessage || 'Payment failed as reported by webhook.'
          });

          // Send a "Payment Failed" notification to the user.
          // sendPaymentFailedEmail(payment.userId, payment.reservationId);

          break;
        }
      }

      // Acknowledge the webhook was successfully received and processed.
      res.sendStatus(200);

    } catch (err) {
        console.error('Webhook processing error:', err);
        res.sendStatus(500);
    }
};