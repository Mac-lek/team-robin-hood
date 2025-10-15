const express = require("express");
const router = express.Router();
const upload = require("../../middleware/multer");
const cloudinary = require("../../config/cloudinary");
const carController = require("./car.controller");
const { requireAuth } = require("../../middleware/auth");
const authorize = require("../../middleware/authorize");

// public routes
router.get("/", (req, res, next) => carController.getAllCars(req, res, next));
router.get("/:id", (req, res, next) => carController.getCarById(req, res, next));

//admin specific routes
router.post(
  "/",
  requireAuth,
  authorize("admin"),
  upload.array("photos"),
  (req, res, next) => carController.createCar(req, res, next)
);
router.put(
  "/:id",
  requireAuth,
  authorize("admin"),
  upload.array("photos"),
  (req, res, next) => carController.updateCar(req, res, next)
);
router.delete(
  "/:id",
  requireAuth,
  authorize("admin"),
  (req, res, next) => carController.deleteCar(req, res, next)
);

module.exports = router;
