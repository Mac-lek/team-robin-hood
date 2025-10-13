const express = require("express");
const router = express.Router();
const upload = require("../../middleware/multer");
const cloudinary = require("../../config/cloudinary");
const carController = require("./car.controller");

// CRUD routes
router.post("/", upload.array("photos"), carController.createCar);
router.get("/", carController.getAllCars);
router.get("/:id", carController.getCarById);
router.put("/:id", upload.array("photos"), carController.updateCar);
router.delete("/:id", carController.deleteCar);

module.exports = router;
