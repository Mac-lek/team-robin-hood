// const redis = require('redis');

// const redisClient = redis.createClient({
//     host: process.env.REDIS_HOST,
//     port: process.env.REDIS_PORT,
//     password: process.env.REDIS_PASSWORD
// });

// redisClient.on('error', (err) => {
//     console.log('🔴 Redis Error:', err);
// });

// (async () => {
//     try {
//         await redisClient.connect();
//         console.log('Successfully connected to Redis.');
//     } catch (err) {
//         console.error('Could not connect to Redis:', err);
//     }
// })();


// module.exports = redisClient;