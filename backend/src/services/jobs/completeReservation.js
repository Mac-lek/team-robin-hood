const cron = require('node-cron');
const { Reservation, sequelize } = require('../../models');
const { Op } = require('sequelize');
const redisClient = require('../../config/redisConfig');

const autoCompleteReservations = () => {
    cron.schedule('0 * * * *', async () => {
        console.log("Running auto-complete reservation job...");

        const now = new Date();

        const transaction = await sequelize.transaction();

        try {
            //Mark all reservations that ended as completed
            const [count, updatedReservations] = await Reservation.update(
                { status: 'completed' },
                {
                    where: {
                        status: 'confirmed',
                        endDate: { [Op.lt]: now },
                    },
                    transaction,
                    returning: true,
                }
            );

            await transaction.commit();
            console.log(`✅ ${count} reservation(s) marked as completed.`);

            // Clean up Redis cache for affected users
            if (updatedReservations && updatedReservations.length > 0) {
                for (const resv of updatedReservations) {
                    const keys = await redisClient.keys(`user:${resv.userId}:*`);
                    if (keys.length > 0) await redisClient.del(keys);
                }
            }

            console.log('🧭 Reservation auto-complete job finished successfully.');
        } catch (err) {
            await transaction.rollback();
            console.error('❌ Error auto-completing reservations:', err);
        }
    });
}

module.exports = { autoCompleteReservations };