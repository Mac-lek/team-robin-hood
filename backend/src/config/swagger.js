const path = require("path");
const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Team Robin Hood API",
      version: "1.0.0",
      description: "API documentation for Team Robin Hood backend",
    },
    servers: [
      { url: "http://localhost:3000", description: "Local server" },
    ],
  },
  apis: [path.resolve(__dirname, "../modules/**/*.route.js")], // ✅ absolute path
};

const swaggerSpec = swaggerJsdoc(options);
module.exports = swaggerSpec;
