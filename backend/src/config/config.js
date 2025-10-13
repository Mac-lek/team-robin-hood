require('dotenv').config(); // load .env

module.exports = {
  
  development: {
    username: process.env.DB_USER || "defaultdb",
    password: process.env.DB_PASS, // || //"password",
    database: process.env.DB_NAME, // || "mydb_dev",
    port: process.env.DB_PORT, // || 5432,
    host: process.env.DB_HOST, // || "127.0.0.1",
    dialect: process.env.DB_DIALECT, //|| "postgres",
    dialectOptions: {
      // ssl: {
      //   require: false,
      //   rejectUnauthorized: false
      // }
    }
  },
  test: {
    username: process.env.DB_USER || "postgres",
    password: process.env.DB_PASS || "password",
    database: process.env.DB_NAME_TEST || "mydb_test",
    host: process.env.DB_HOST || "127.0.0.1",
    dialect: process.env.DB_DIALECT || "postgres",
    dialectOptions: {
      // ssl: {
      //   require: false,
      //   rejectUnauthorized: false
      // }
    }
  },
  production: {
    username: process.env.DB_USER || "postgres",
    password: process.env.DB_PASS || "password",
    database: process.env.DB_NAME || "mydb_dev",
    port: process.env.DB_PORT || 5432,
    host: process.env.DB_HOST || "127.0.0.1",
    dialect: process.env.DB_DIALECT || "postgres",
    dialectOptions: {
      ssl: {
        require: false,
        rejectUnauthorized: false
      }
    }
  }
};