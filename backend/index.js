const express = require('express');
const dotenv = require("dotenv");
const cookieParser = require('cookie-parser');
const morgan = require('morgan'); // logging middleware
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require("./src/config/swagger");
const cors = require('cors');
require("./src/config/redisConfig");


dotenv.config();

const { scheduleGuestReminders, scheduleReservationExpiry } = require('./src/services/jobs/reservationReminder');
const { autoCompleteReservations } = require("./src/services/jobs/completeReservation");

// Import RabbitMQ connection
const { connectRabbitMQ } = require('./src/utils/rabbitmq');
const { startNotificationConsumer } = require('./src/services/notifications/notificationConsumer');

// Import models (Sequelize instance + models)

const db = require('./src/models');

// Import routes
const userRoutes = require('./src/modules/user/user.route');
const authRoutes = require('./src/modules/auth/auth.route');
const carRoutes = require('./src/modules/car/car.route');
const reservationRoutes = require('./src/modules/reservation/reservation.routes');
const adminAvailabilityRoutes = require('./src/modules/admin/adminAvailability.route');
const adminReservationRoutes = require('./src/modules/admin/adminReservation.route');
const adminReportsRoutes = require('./src/modules/admin/adminReports.route');
const paymentRoutes = require('./src/services/payment/payment.routes');

const app = express();
const port = process.env.PORT || 3000;

// ------------------ MIDDLEWARE ------------------
const corsOptions = {
  origin: (origin, callback) => {
    const allowedOriginsEnv = process.env.CORS_ALLOWED_ORIGINS || '';
    const allowedOrigins = allowedOriginsEnv
      .split(',')
      .map((value) => value.trim())
      .filter(Boolean);

    if (!origin) return callback(null, true); // Allow mobile/curl
    if (allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    const msg = `CORS policy does not allow access from origin: ${origin}`;
    return callback(new Error(msg), false);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use(morgan('dev')); // logs HTTP requests
app.use(cookieParser()); // parse cookies

// ------------------ DATABASE ------------------
db.sequelize.authenticate()
  .then(() => {
    console.log('Database connected...');
    // Start the cron job when the server starts
    scheduleGuestReminders();
    scheduleReservationExpiry();
    console.log('Reservation schedulers (reminders and expiry) have been started.');
  })
  .catch(err => console.log('Error in connecting database: ' + err));

// RabbitMQ connection
connectRabbitMQ()
    .then(() => {
        console.log("RabbitMQ connection established.");
        // Start notification consumer
        startNotificationConsumer();

    })
    .catch((error) => {
        console.error("Application failed to start due to connection error:", error);
        process.exit(1); // Exit the process if the connection fails
    });

// ------------------ ROUTES ------------------
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use("/api/cars", carRoutes);
app.use("/api/reservations", reservationRoutes);
app.use('/api/admin/availability', adminAvailabilityRoutes);
app.use('/api/admin/reservations', adminReservationRoutes);
app.use('/api/admin/reports', adminReportsRoutes);
app.use('/api/payment', paymentRoutes);
// Health check
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

// ------------------ SERVER ------------------
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
