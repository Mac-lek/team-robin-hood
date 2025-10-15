'use strict';

const express = require('express');
const router = express.Router();
const upload = require('../../middleware/multer');
const adminAuth = require('../../middleware/adminAuth');
const carController = require('../car/car.controller');

router.post('/', adminAuth, upload.array('photos'), carController.createCar);
router.put('/:id', adminAuth, upload.array('photos'), carController.updateCar);
router.delete('/:id', adminAuth, carController.deleteCar);

module.exports = router;
