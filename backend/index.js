// backend/index.js
const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require("dotenv");
const cookieParser = require('cookie-parser');
const morgan = require('morgan'); // logging middleware

dotenv.config();

// Import models (Sequelize instance + models)
const db = require('./src/models');

// Import routes
const userRouter = require('./src/modules/user/user.route');
const authRoutes = require('./src/modules/auth/auth.route');
const carRoutes = require('./src/modules/car/car.route');

const app = express();
const port = process.env.PORT || 3000;

// ------------------ MIDDLEWARE ------------------
app.use(morgan('dev')); // logs HTTP requests
app.use(bodyParser.json()); // parse JSON bodies
app.use(bodyParser.urlencoded({ extended: true })); // parse URL-encoded bodies
app.use(cookieParser()); // parse cookies

// ------------------ DATABASE ------------------
db.sequelize.authenticate()
  .then(() => console.log('Database connected...'))
  .catch(err => console.log('Error connecting database: ' + err));

// ------------------ ROUTES ------------------
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);
app.use("/api/cars", carRoutes);

// Health check
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

// ------------------ SERVER ------------------
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
