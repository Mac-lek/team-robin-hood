const CarMapper = require("./car.mapper");
const carService = require("./car.service");
const CreateCarDto = require("./dto/create-car.dto");
const UpdateCarDto = require("./dto/update-car.dto");


exports.createCar = async (req, res) => {
  try {
    const dto = new CreateCarDto(req.body);
    const car = await carService.createCar(dto);
    res.status(201).json(CarMapper.toResponse(car));
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


exports.getAllCars = async (req, res) => {
  try {
    const cars = await carService.getAllCars();
    res.json(CarMapper.toResponseList(cars));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.getCarById = async (req, res) => {
  try {
    const car = await carService.getCarById(req.params.id);
    if (!car) return res.status(404).json({ message: "Car not found" });
    res.json(CarMapper.toResponse(car));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateCar = async (req, res) => {
  try {
    const dto = new UpdateCarDto(req.body);
    const car = await carService.updateCar(req.params.id, dto);
    if (!car) return res.status(404).json({ message: "Car not found" });
    res.json(CarMapper.toResponse(car));
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


exports.deleteCar = async (req, res) => {
  try {
    const car = await carService.deleteCar(req.params.id);
    if (!car) return res.status(404).json({ message: "Car not found" });
    res.json({ message: "Car deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
