const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require("dotenv");
const cookieParser = require('cookie-parser');
const morgan = require('morgan'); // logging middleware
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require("./src/config/swagger");
const cors = require('cors');
require("./src/config/redisConfig");


dotenv.config();

const { scheduleGuestReminders, scheduleReservationExpiry } = require('./src/services/jobs/reservationReminder');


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
// const allowedOrigins = [
//   'https://admin-carconnectt.pages.dev',
//   'https://carconnectt.pages.dev'
// ];


const corsOptions = {
  origin: '*',  // Allow all origins for testing
  // origin: (origin, callback) => {
  //   // Allow requests without origin (like mobile apps, curl, or Postman)
  //   if (!origin) return callback(null, true);

  //   if (!allowedOrigins.includes(origin)) {
  //     const msg = 'CORS policy does not allow access from this origin.';
  //     return callback(new Error(msg), false);
  //   }

  //   return callback(null, true);
  // },
  credentials: true,
};

app.use((req, res, next) => {
  cors(corsOptions)(req, res, (err) => {
    if (err) {
      console.error('CORS Error:', err.message);
      return res.status(403).json({
        success: false,
        message: err.message || 'CORS Error: Access denied.',
      });
    }
    next();
  });
});
app.use(cors());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use(morgan('dev')); // logs HTTP requests
app.use(bodyParser.json()); // parse JSON bodies
app.use(bodyParser.urlencoded({ extended: true })); // parse URL-encoded bodies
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