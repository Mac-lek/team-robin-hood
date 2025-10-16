const { Car, CarAvailability } = require('../../models');

exports.createAvailability = async (req, res) => {
  try {
    const { carId } = req.params;
    const { startDate, endDate, available } = req.body;

    // Validate request data
    if (!startDate || !endDate || available === undefined) {
      return res.status(400).json({
        message: 'Invalid data. Please provide startDate, endDate, and availability status.',
      });
    }

    if (isNaN(new Date(startDate)) || isNaN(new Date(endDate))) {
      return res.status(400).json({ message: 'Invalid date format for startDate or endDate.' });
    }

    // Check if user is admin
    const isAdmin = req.user.accountType === 'admin' || req.user.accountType === 'owner';

    // Find car based on role
    const car = await Car.findOne({
      where: isAdmin ? { id: carId } : { id: carId, userId: req.user.id },
    });

    if (!car) {
      return res.status(404).json({ message: 'Car not found or not owned by you.' });
    }

    // Create availability records for each date in the range
    const start = new Date(startDate);
    const end = new Date(endDate);
    const availabilityRecords = [];

    for (let date = start; date <= end; date.setDate(date.getDate() + 1)) {
      availabilityRecords.push({
        carId,
        date: new Date(date), // Ensure the date is properly formatted
        available,
      });
    }

    await CarAvailability.bulkCreate(availabilityRecords);

    return res.status(201).json({ message: 'Availability created successfully.' });
  } catch (err) {
    console.error('Error creating availability:', err);
    res.status(500).json({ message: 'Failed to create availability.' });
  }
};

exports.updateAvailability = async (req, res) => {
  try {
    const { carId, availabilityId } = req.params;
    const { startDate, endDate, available } = req.body;

    // Validate request data
    if (!startDate && !endDate && available === undefined) {
      return res.status(400).json({
        message: 'Invalid data. Please provide at least one field to update.',
      });
    }

    // Check if user is admin
    const isAdmin = req.user.accountType === 'admin' || req.user.accountType === 'owner';

    // Find car based on role
    const car = await Car.findOne({
      where: isAdmin ? { id: carId } : { id: carId, userId: req.user.id },
    });

    if (!car) {
      return res.status(404).json({ message: 'Car not found or not owned by you.' });
    }

    // Find the availability record
    const record = await CarAvailability.findOne({
      where: { id: availabilityId, carId },
    });

    if (!record) {
      return res.status(404).json({ message: 'Availability not found.' });
    }

    // Update the availability record
    if (startDate) record.startDate = startDate;
    if (endDate) record.endDate = endDate;
    if (available !== undefined) record.available = available;
    await record.save();

    res.json(record);
  } catch (err) {
    console.error('Error updating availability:', err);
    res.status(500).json({ message: 'Failed to update availability.' });
  }
};

exports.getAvailability = async (req, res) => {
  try {
    const { carId } = req.params;

    // Check if the user is an admin
    const isAdmin = req.user.accountType === 'admin' || req.user.accountType === 'owner';

    // Query the car based on the user's role
    const car = await Car.findOne({
      where: isAdmin ? { id: carId } : { id: carId, userId: req.user.id },
    });

    if (!car) {
      return res.status(404).json({ message: 'Car not found or not owned by you.' });
    }

    // Ensure the car is available
    if (car.status !== 'available') {
      return res.status(400).json({ message: 'Car is not available.' });
    }

    // Fetch availability for the car
    const availability = await CarAvailability.findAll({ where: { carId } });
    res.json(availability);
  } catch (err) {
    console.error('Error fetching availability:', err);
    res.status(500).json({ message: 'Failed to fetch availability.' });
  }
};

exports.deleteAvailability = async (req, res) => {
  try {
    const { carId, availabilityId } = req.params;

    // Check if user is admin
    const isAdmin = req.user.accountType === 'admin' || req.user.accountType === 'owner';

    // Find car based on role
    const car = await Car.findOne({
      where: isAdmin ? { id: carId } : { id: carId, userId: req.user.id },
    });

    if (!car) {
      return res.status(404).json({ message: 'Car not found or not owned by you.' });
    }

    const record = await CarAvailability.findOne({ where: { id: availabilityId, carId } });
    if (!record) {
      return res.status(404).json({ message: 'Availability not found.' });
    }

    await record.destroy();
    res.json({ message: 'Availability deleted.' });
  } catch (err) {
    console.error('Error deleting availability:', err);
    res.status(500).json({ message: 'Failed to delete availability.' });
  }
};