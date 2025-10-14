const CarMapper = require("./car.mapper");
const carService = require("./car.service");
const CreateCarDto = require("./dto/create-car.dto");
const UpdateCarDto = require("./dto/update-car.dto");
const { publishNotification, buildNotification } = require("../../services/notifications/notificationPublisher");

//create a new car
exports.createCar = async (req, res) => {
  try {
    const dto = new CreateCarDto(req.body);
    const car = await carService.createCar(dto, req.files);

    // fire-and-forget example notification publish (does not affect response)
    try {
      const notification = buildNotification({
        type: "new_reservation",
        title: "New car created",
        message: `Car ${car?.id || ''} created successfully`,
        sent_via: "email",
        to: req.user?.email || process.env.NOTIFICATION_FALLBACK_EMAIL
      });
      publishNotification(notification);
    } catch (e) {
      console.warn('Notification failed:', e.message);
    }

    res.status(201).json(CarMapper.toResponse(car));
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

//get all cars
exports.getAllCars = async (req, res) => {
  try {
    const cars = await carService.getAllCars();
    res.json(CarMapper.toResponseList(cars));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

//get car by id
exports.getCarById = async (req, res) => {
  try {
    const car = await carService.getCarById(req.params.id);
    if (!car) return res.status(404).json({ message: "Car not found" });
    res.json(CarMapper.toResponse(car));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

//update existing cars
exports.updateCar = async (req, res) => {
  try {
    const { id } = req.params;
    const dto = new UpdateCarDto(req.body);

    const updatedCar = await carService.updateCar(id, dto, req.files);

    if (!updatedCar) {
      return res.status(404).json({ message: 'Car not found' });
    }

    res.json({
      message: 'Car updated successfully',
      car: CarMapper.toResponse(updatedCar),
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


// delete car by id
exports.deleteCar = async (req, res) => {
  try {
    const car = await carService.deleteCar(req.params.id);
    if (!car) return res.status(404).json({ message: "Car not found" });
    res.json({ message: "Car deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
