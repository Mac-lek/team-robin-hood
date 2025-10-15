const { Car, Reservation } = require("../../models");
const { Op } = require("sequelize");
const cloudinary = require("../../config/cloudinary");
const fs = require("fs");

/**
 * Persist a new car, uploading any attached photos to Cloudinary first.
 * @param {object} data - Car attributes (dto) to persist.
 * @param {Array<{ path: string }>} files - Uploaded files from Multer.
 * @returns {Promise<Car>}
 */
async function createCar(data, files) {
  // If there are files to upload
  let photoUrls = [];
  if (files && files.length > 0) {
    const uploads = files.map( async (file) => {
      const result = await cloudinary.uploader.upload(file.path, { folder: "cars" });
      // Delete the file from local uploads folder after upload
      fs.unlinkSync(file.path);
      return result.secure_url;
    });
    photoUrls = await Promise.all(uploads);
  }

  // Merge photo URLs into data
  const carData = { ...data, photos: photoUrls };
  return await Car.create(carData);
}

/**
 * Retrieve every car in the catalogue (admin use).
 * @returns {Promise<Car[]>}
 */
async function getAllCars() {
  return await Car.findAll();
}

/**
 * Look up a car by its primary key.
 * @param {number|string} id
 * @returns {Promise<Car|null>}
 */
async function getCarById(id) {
  return await Car.findByPk(id);
}

async function ensureNoActiveReservations(carId) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const conflictingReservation = await Reservation.findOne({
    where: {
      carId,
      status: { [Op.in]: ['pending', 'confirmed', 'soft'] },
      endDate: { [Op.gte]: today },
    },
  });

  if (conflictingReservation) {
    throw new Error("Car has an active or upcoming reservation and cannot be modified.");
  }
}

/**
 * Update an existing car with the provided data.
 * Rejects the update if the car has an active or upcoming reservation.
 * @param {number|string} id
 * @param {object} data
 * @returns {Promise<Car|null>}
 */
async function updateCar(id, data) {
  const car = await Car.findByPk(id);
  if (!car) return null;

  await ensureNoActiveReservations(id);
  return await car.update(data);
}

/**
 * Destroy a car and return the deleted instance (if any).
 * Refuses to delete when the car is attached to an active or upcoming reservation.
 * @param {number|string} id
 * @returns {Promise<Car|null>}
 */
async function deleteCar(id) {
  const car = await Car.findByPk(id);
  if (!car) return null;

  await ensureNoActiveReservations(id);
  await car.destroy();
  return car;
}

module.exports = {
  createCar,
  getAllCars,
  getCarById,
  updateCar,
  deleteCar,
};
