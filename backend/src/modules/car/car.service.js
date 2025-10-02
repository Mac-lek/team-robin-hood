const { Car } = require("../../models");

// create
async function createCar(data) {
  return await Car.create(data);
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
  return await car.update(data);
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
