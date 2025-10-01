const express = require('express');
const bodyParser = require('body-parser');

// // Import models/index.js (Sequelize instance + models)
const db = require('./src/models');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

//database connection
db.sequelize.authenticate()
  .then(() => console.log('Database connected...'))
  .catch(err => console.log('Error in connecting database: ' + err));

db.sequelize.sync({ alter: true })
  .then(() => console.log("✅ Models synced with database"))
  .catch(err => console.error("Sync error:", err));


// Start server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

module.exports = app;