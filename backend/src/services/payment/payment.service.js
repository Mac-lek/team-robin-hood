const { randomUUID } = require('crypto');
const axios = require('axios'); // for webhook simulation

exports.createPaymentIntent = async ({ amount, currency, reservationId, description }) => {
  return {
    paymentIntentId: `pi_${randomUUID()}`,
    clientToken: `tok_${randomUUID()}`,
    amount,
    currency,
    reservationId,
    description
  };
};

exports.capturePayment = async ({ paymentIntentId, cardNumber, exp, cvc, idempotencyKey }) => {
  // Determine outcome based on test rules
  const lastDigit = parseInt(cardNumber.slice(-1), 10);
  let status = 'succeeded';
  let providerMessage = 'Payment processed successfully.';

  if (cardNumber === '4000000000000002') {
    status = 'declined';
    providerMessage = 'Card declined by issuer.';
  } else if (cardNumber === '4242424242424242') {
    status = 'succeeded';
  } else if (isNaN(lastDigit)) {
    status = 'failed';
    providerMessage = 'Invalid card number.';
  } else if (lastDigit % 2 !== 0) {
    status = 'failed';
    providerMessage = 'Transaction failed due to test rule (odd last digit).';
  }

  // Simulate possible delay
  await new Promise(r => setTimeout(r, 500));

  const payment = {
    paymentId: `pay_${randomUUID()}`,
    paymentIntentId,
    status,
    providerMessage
  };


  // Schedule webhook asynchronously, detached from request
  setTimeout(async () => {
    console.log("--- 🕵️‍♂️ Webhook Task Started ---");
    const eventType = status === 'succeeded' ? 'payment.succeeded' : 'payment.failed';
    const webhookUrl = `${process.env.BASE_URL}/api/payment/webhook`;

    try {
      console.log("🌍 Sending webhook to:", webhookUrl);
      await axios.post(webhookUrl, {
        type: eventType,
        data: payment,
      });
      console.log("✅ Webhook sent successfully!");
    } catch (err) {
      console.error("❌ Webhook sending failed:", err.message);
    }
  }, 0);

  return payment;
};

exports.refundPayment = async ({ paymentId, amount }) => {
  return {
    refundId: `ref_${randomUUID()}`,
    status: 'succeeded',
    amount
  };
};