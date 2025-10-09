const express = require("express");
const router = express.Router();
const upload = require("../../middleware/multer");
const cloudinary = require("../../config/cloudinary");
const carController = require("./car.controller");
const createAuthMiddleware = require("../../middleware/auth");
const authorize = require("../../middleware/authorize");

const authenticate = createAuthMiddleware();

// public routes
router.get("/", carController.getAllCars);
router.get("/:id", carController.getCarById);

//admin specific routes
router.post("/", authenticate, authorize("admin"), upload.array("photos"), carController.createCar);
router.put("/:id", authenticate, authorize("admin"), upload.array("photos"), carController.updateCar);
router.delete("/:id", authenticate, authorize("admin"), carController.deleteCar);

module.exports = router;
