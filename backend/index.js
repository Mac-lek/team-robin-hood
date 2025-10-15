// backend/index.js
const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require("dotenv");
const cookieParser = require('cookie-parser');
const morgan = require('morgan'); // logging middleware
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require("./src/config/swagger")
require("./src/config/redisConfig");


dotenv.config();

const { scheduleGuestReminders, scheduleReservationExpiry } = require('./src/services/jobs/reservationReminder');


// Import RabbitMQ connection
const { connectRabbitMQ } = require('./src/utils/rabbitmq');
const { startNotificationConsumer } = require('./src/services/notifications/notificationConsumer');

// Import models (Sequelize instance + models)

const db = require('./src/models');

// Import routes
const authRoutes = require('./src/modules/auth/auth.route');
const adminAuthRoutes = require('./src/modules/admin/admin.route');
const adminCarRoutes = require('./src/modules/admin/admin.car.route');
const adminReservationRoutes = require('./src/modules/admin/admin.reservation.route');
const userRoutes = require('./src/modules/user/user.route');
const carRoutes = require('./src/modules/car/car.route');
const reservationRoutes = require('./src/modules/reservation/reservation.routes');

const app = express();
const port = process.env.PORT || 3000;

// Disable etag generation so API clients always receive a fresh body (avoids 304 responses with empty payloads)
app.disable('etag');

// ------------------ MIDDLEWARE ------------------
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use(morgan('dev')); // logs HTTP requests
app.use(cors({
  origin: (process.env.ADMIN_APP_URL || 'http://localhost:5173').split(',').map(url => url.trim()),
  credentials: true,
}));
app.use(bodyParser.json()); // parse JSON bodies
app.use(bodyParser.urlencoded({ extended: true })); // parse URL-encoded bodies
app.use(cookieParser()); // parse cookies

// ------------------ DATABASE ------------------
db.sequelize.authenticate()
  .then(() => console.log('Database connected...'))
  .catch(err => console.log('Error in connecting database: ' + err));

// // RabbitMQ connection
// connectRabbitMQ()
//     .then(() => {
//         console.log("RabbitMQ connection established.");
//         // Start notification consumer
//         startNotificationConsumer();

//     })
//     .catch((error) => {
//         console.error("Application failed to start due to connection error:", error);
//         process.exit(1); // Exit the process if the connection fails
//     });

// ------------------ ROUTES ------------------
app.use('/api/auth', authRoutes);
app.use('/api/admin/auth', adminAuthRoutes);
app.use('/api/admin/cars', adminCarRoutes);
app.use('/api/admin/reservations', adminReservationRoutes);
app.use('/api/user', userRoutes);
app.use("/api/cars", carRoutes);
app.use("/api/reservation", reservationRoutes);
// Health check
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

// ------------------ SERVER ------------------
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
  // Start the cron job when the server starts
//   scheduleGuestReminders();
//   scheduleReservationExpiry();
  console.log('Reservation schedulers (reminders and expiry) have been started.');
});
