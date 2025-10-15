const CarMapper = require("./car.mapper");
const carService = require("./car.service");
const CreateCarDto = require("./dto/create-car.dto");
const UpdateCarDto = require("./dto/update-car.dto");
const { publishNotification, publishNotificationSafe, buildNotification } = require("../../services/notifications/notificationPublisher");

/**
 * Create a new car record from the request payload (plus uploaded photos) and return it.
 * Publishes a notification asynchronously but never blocks the API response.
 */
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
      publishNotificationSafe(publishNotification, notification);
    } catch (e) {
      // swallow publish errors to avoid impacting API response
      console.warn('Notification failed:', e.message);
    }
    res.status(201).json(CarMapper.toResponse(car));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to update car.";
    if (message.includes("active or upcoming reservation")) {
      return res.status(409).json({ error: message });
    }
    res.status(400).json({ error: message });
  }
};

/**
 * Retrieve every car in the system without filtering and return a normalized DTO list.
 */
exports.getAllCars = async (req, res) => {
  try {
    const cars = await carService.getAllCars();
    res.json(CarMapper.toResponseList(cars));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to delete car.";
    if (message.includes("active or upcoming reservation")) {
      return res.status(409).json({ error: message });
    }
    res.status(500).json({ error: message });
  }
};

/**
 * Fetch a single car by its identifier.
 * Responds with 404 when the car cannot be found.
 */
exports.getCarById = async (req, res) => {
  try {
    const car = await carService.getCarById(req.params.id);
    if (!car) return res.status(404).json({ message: "Car not found" });
    res.json(CarMapper.toResponse(car));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Update an existing car with the given payload (and optional uploaded photos).
 * Responds with 404 when the car no longer exists.
 */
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


/**
 * Permanently delete a car.
 * Responds with 404 when the car cannot be found.
 */
exports.deleteCar = async (req, res) => {
  try {
    const car = await carService.deleteCar(req.params.id);
    if (!car) return res.status(404).json({ message: "Car not found" });
    res.json({ message: "Car deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
