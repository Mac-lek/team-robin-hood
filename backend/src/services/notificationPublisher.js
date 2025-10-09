const { getChannel } = require('../utils/rabbitmq');

async function publishNotification(notification) {
	const channel = getChannel();
	await channel.assertQueue('notifications', { durable: true });
	channel.sendToQueue('notifications', Buffer.from(JSON.stringify(notification)), { persistent: true });
}

function buildNotification({ type, title, message, to, sent_via, channel }) {
	return { type, title, message, to, sent_via: sent_via || channel };
}

module.exports = { publishNotification, buildNotification };