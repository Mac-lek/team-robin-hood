const { Car } = require("../../models");
const cloudinary = require("../../config/cloudinary");
const fs = require("fs");

// create
async function createCar(data, files) {
  let photoUrls = [];
  if (files && files.length > 0) {
    const uploads = files.map(async (file) => {
      const result = await cloudinary.uploader.upload(file.path, { folder: "cars" });
      fs.unlinkSync(file.path); // Delete the file from local uploads folder after upload
      return result.secure_url;
    });
    photoUrls = await Promise.all(uploads);
  }

  // Merge photo URLs and rules into data
  const carData = { ...data, photos: photoUrls, rules: data.rules };
  return await Car.create(carData);
}

// get all
async function getAllCars() {
  return await Car.findAll();
}

//get by id
async function getCarById(id) {
  return await Car.findByPk(id);
}

// upate
async function updateCar(id, data) {
  const car = await Car.findByPk(id);
  if (!car) return null;

  // Include rules in the update
  return await car.update({ ...data, rules: data.rules });
}

// delete
async function deleteCar(id) {
  const car = await Car.findByPk(id);
  if (!car) return null;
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
