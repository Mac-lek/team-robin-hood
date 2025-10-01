const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require("dotenv");
const cookieParser = require('cookie-parser');
dotenv.config();

// // Import models/index.js (Sequelize instance + models)
const db = require('./src/models');

// Import routes
const authRoutes = require('./src/modules/auth/auth.route');
const carRoutes = require('./src/modules/car/car.route');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

//database connection
db.sequelize.authenticate()
  .then(() => console.log('Database connected...'))
  .catch(err => console.log('Error in connecting database: ' + err));

db.sequelize.sync({ alter: true })
  .then(() => console.log("Models synced with database"))
  .catch(err => console.error("Sync error:", err));

// Use routes
app.use('/api/auth', authRoutes);
app.use("/api/cars", carRoutes);


// Health check route
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

// Start server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

module.exports = app;