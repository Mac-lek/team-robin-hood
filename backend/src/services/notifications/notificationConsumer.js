const { getChannel } = require('../../utils/rabbitmq');
const { sendEmail } = require('../../utils/email');

async function startNotificationConsumer() {
  const channel = getChannel();
  await channel.assertQueue('notifications', { durable: true });
  
  console.log('Notification consumer started and listening for messages...');
  
  channel.consume('notifications', async (msg) => {
    if (!msg) return;
    
    try {
      const payload = JSON.parse(msg.content.toString());
      console.log(`Processing notification: ${payload.type} to ${payload.to}`);
      
      // Handle email notifications
      if (payload && (payload.sent_via === 'email' || payload.channel === 'email')) {
        await processEmailNotification(payload);
      }
      
      // Future: Handle other notification types
      // if (payload.sent_via === 'sms') { ... }
      // if (payload.sent_via === 'push') { ... }
      // if (payload.sent_via === 'in_app') { ... }
      
      channel.ack(msg);
      console.log(`Successfully processed notification: ${payload.type}`);
      
    } catch (error) {
      console.error('Failed processing notification message:', error);
      console.error('Message content:', msg.content.toString());
      
      // Don't requeue to avoid poison message loops
      // In production, you might want to send to a dead letter queue
      channel.nack(msg, false, false);
    }
  });
}

async function processEmailNotification(payload) {
  try {
    const emailData = {
      to: payload.to,
      subject: payload.subject || payload.title || payload.type || 'Notification',
      text: payload.text || payload.message || '',
      html: payload.html || null
    };

    // Validate required fields
    if (!emailData.to || !emailData.subject) {
      throw new Error('Missing required email fields: to or subject');
    }

    // Send email
    const result = await sendEmail(emailData);
    console.log(`Email sent successfully: ${payload.type} to ${payload.to}`);
    
    // Future: Log to database for tracking
    // await logNotificationSent(payload, result);
    
    return result;
    
  } catch (error) {
    console.error(`Failed to send email for ${payload.type}:`, error);
    throw error;
  }
}

// Future: Add notification tracking/logging
/*
async function logNotificationSent(payload, emailResult) {
  try {
    // Log to database for tracking delivery status
    await Notification.create({
      userId: payload.userId,
      reservationId: payload.reservationId,
      type: payload.type,
      channel: 'email',
      status: 'sent',
      sentAt: new Date(),
      metadata: payload.metadata
    });
  } catch (error) {
    console.error('Failed to log notification:', error);
  }
}
*/

module.exports = { startNotificationConsumer };
