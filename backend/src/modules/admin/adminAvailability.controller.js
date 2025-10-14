const { Car, CarAvailability } = require('../../models');

exports.createAvailability = async (req, res) => {
  try {
    const { carId } = req.params;
    const { startDate, endDate, available } = req.body;

    // Validate request data
    if (!startDate || !endDate || available === undefined) {
      return res.status(400).json({ message: 'Invalid data. Please provide startDate, endDate, and availability status.' });
    }

    const car = await Car.findOne({ where: { id: carId, ownerId: req.user.id } });
    if (!car) return res.status(404).json({ message: 'Car not found or not owned by you' });

    const record = await CarAvailability.create({ carId, startDate, endDate, available });
    return res.status(201).json(record);
  } catch (err) {
    console.error('Error creating availability:', err);
    res.status(500).json({ message: 'Failed to create availability' });
  }
};

exports.updateAvailability = async (req, res) => {
  try {
    const { carId, availabilityId } = req.params;
    const { startDate, endDate, available } = req.body;

    // Validate request data
    if (!startDate && !endDate && available === undefined) {
      return res.status(400).json({ message: 'Invalid data. Please provide at least one field to update.' });
    }

    const car = await Car.findOne({ where: { id: carId, ownerId: req.user.id } });
    if (!car) return res.status(404).json({ message: 'Car not found or not owned by you' });

    const record = await CarAvailability.findOne({ where: { id: availabilityId, carId } });
    if (!record) return res.status(404).json({ message: 'Availability not found' });

    // Update the availability record
    if (startDate) record.startDate = startDate;
    if (endDate) record.endDate = endDate;
    if (available !== undefined) record.available = available;
    await record.save();

    res.json(record);
  } catch (err) {
    console.error('Error updating availability:', err);
    res.status(500).json({ message: 'Failed to update availability' });
  }
};

exports.getAvailability = async (req, res) => {
  try {
    const { carId } = req.params;
    const car = await Car.findOne({ where: { id: carId, ownerId: req.user.id } });
    if (!car) return res.status(404).json({ message: 'Car not found or not owned by you' });

    const availability = await CarAvailability.findAll({ where: { carId } });
    res.json(availability);
  } catch (err) {
    console.error('Error fetching availability:', err);
    res.status(500).json({ message: 'Failed to fetch availability' });
  }
};

exports.deleteAvailability = async (req, res) => {
  try {
    const { carId, availabilityId } = req.params;
    const car = await Car.findOne({ where: { id: carId, ownerId: req.user.id } });
    if (!car) return res.status(404).json({ message: 'Car not found or not owned by you' });

    const record = await CarAvailability.findOne({ where: { id: availabilityId, carId } });
    if (!record) return res.status(404).json({ message: 'Availability not found' });

    await record.destroy();
    res.json({ message: 'Availability deleted' });
  } catch (err) {
    console.error('Error deleting availability:', err);
    res.status(500).json({ message: 'Failed to delete availability' });
  }
};