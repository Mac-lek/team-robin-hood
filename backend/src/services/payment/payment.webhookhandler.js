exports.handleWebhook = async (req, res) => {
  const { type, data } = req.body;
  try {
    switch (type) {
      case 'payment.succeeded':
        // Update reservation paymentStatus
        await Payment.update({ status: 'succeeded' }, { where: { paymentId: data.paymentId } });
        break;
      case 'payment.failed':
        await Payment.update({ status: 'failed' }, { where: { paymentId: data.paymentId } });
        break;
      case 'refund.succeeded':
        await Payment.update({ status: 'refunded' }, { where: { paymentId: data.paymentId } });
        break;
    }
    res.sendStatus(200);
  } catch (err) {
    console.error('Webhook error:', err);
    res.sendStatus(500);
  }
};