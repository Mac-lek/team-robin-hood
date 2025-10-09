const { getChannel } = require('../utils/rabbitmq');
const { sendEmail } = require('../utils/email');

async function startNotificationConsumer() {
	const channel = getChannel();
	await channel.assertQueue('notifications', { durable: true });
	channel.consume('notifications', async (msg) => {
		if (!msg) return;
		try {
			const payload = JSON.parse(msg.content.toString());
			// Expected payload example:
			// { type, title, message, sent_via: 'email'|'in_app'|'sms'|'push', to, html, text }
			if (payload && (payload.sent_via === 'email' || payload.channel === 'email')) {
				await sendEmail({
					to: payload.to,
					subject: payload.title || payload.type || 'Notification',
					text: payload.text || payload.message,
					html: payload.html
				});
			}
			channel.ack(msg);
		} catch (error) {
			console.error('Failed processing notification message:', error);
			// requeue=false to avoid poison message loops; adjust as needed
			channel.nack(msg, false, false);
		}
	});
}

module.exports = { startNotificationConsumer };
