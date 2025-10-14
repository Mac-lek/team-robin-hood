const express = require("express");
const router = express.Router();
const upload = require("../../middleware/multer");
const carController = require("./car.controller");
const { requireAuth } = require("../../middleware/auth"); // Correct import
const authorize = require("../../middleware/authorize");

// Public routes
router.get("/", carController.getAllCars);
router.get("/:id", carController.getCarById);

// Admin-specific routes
router.post("/", requireAuth, authorize(["admin"]), upload.array("photos"), carController.createCar);
router.put("/:id", requireAuth, authorize(["admin"]), upload.array("photos"), carController.updateCar);
router.delete("/:id", requireAuth, authorize(["admin"]), carController.deleteCar);

module.exports = router;
