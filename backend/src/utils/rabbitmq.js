const amqp = require('amqplib');
let connection;
let channel;

async function connectRabbitMQ(retries = 5, delay = 5000) {
    while (retries) {
        try {
            connection = await amqp.connect(process.env.RABBITMQ_URL);
            channel = await connection.createChannel();
            console.log("Connected to RabbitMQ");
            return channel;
        } catch (error) {
            console.error("Failed to connect to RabbitMQ:", error.message);
            retries -= 1;
            if (!retries) throw error;
            console.log(`Retrying in ${delay / 1000}s... (${retries} retries left)`);
            await new Promise((res) => setTimeout(res, delay));
        }
    }
};

function getChannel() {
    if (!channel) {
        throw new Error("RabbitMQ channel is not initialized. Call connectRabbitMQ first.");
    }
    return channel;
};

module.exports = { connectRabbitMQ, getChannel };