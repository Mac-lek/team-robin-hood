const { Reservation, Car } = require('../../models');
const { publishNotificationSafe } = require('../../services/notifications/notificationPublisher');

exports.cancelReservationByOwner = async (req, res) => {
  try {
    const reservation = await Reservation.findByPk(req.params.id, {
      include: { model: Car },
    });
    if (!reservation) return res.status(404).json({ message: 'Reservation not found' });
    if (reservation.Car.ownerId !== req.user.id)
      return res.status(403).json({ message: 'Not your car' });

    reservation.status = 'cancelled';
    await reservation.save();

    await publishNotificationSafe({
      type: 'reservation_cancelled',
      userId: reservation.userId,
      data: { reservationId: reservation.id, cancelledBy: req.user.id },
    });

    res.json({ message: 'Reservation cancelled successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to cancel reservation' });
  }
};

exports.reassignReservation = async (req, res) => {
  try {
    const { newUserId } = req.body;
    const reservation = await Reservation.findByPk(req.params.id, {
      include: { model: Car },
    });
    if (!reservation) return res.status(404).json({ message: 'Reservation not found' });
    if (reservation.Car.ownerId !== req.user.id)
      return res.status(403).json({ message: 'Not your car' });

    reservation.assignedTo = newUserId;
    await reservation.save();

    await publishNotificationSafe({
      type: 'reservation_reassigned',
      userId: newUserId,
      data: { reservationId: reservation.id },
    });

    res.json({ message: 'Reservation reassigned successfully', reservation });
  } catch (err) {
    res.status(500).json({ message: 'Failed to reassign reservation' });
  }
};