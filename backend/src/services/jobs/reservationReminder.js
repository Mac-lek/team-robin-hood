const cron = require('node-cron');
const jwt = require('jsonwebtoken');
const { Op, literal } = require('sequelize');
const { Reservation, User, Car } = require('../../models'); 
const { 
  publishGuestReminder,
  buildReservationNotificationData 
} = require('../notifications/notificationPublisher'); 

/**
 * This cron job runs every 15 minutes. It looks for 'soft' reservations that are
 * expiring in approximately 6 hours and have not yet had a reminder sent.
 */
const scheduleGuestReminders = () => {
    // Runs every 15 minutes: '*/15 * * * *'
    cron.schedule('*/15 * * * *', async () => {
        console.log(`[${new Date().toISOString()}] Running guest reservation reminder job...`);
        
        try {
        // Define the time window for reminders (approx. 6 hours from now)
        const now = new Date();
        
        // We'll look for reservations expiring between 5 hours 45 mins and 6 hours from now.
        // This creates a 15-minute window, preventing duplicate reminders if the job runs frequently.
        const SIX_HOURS_MS = 6 * 60 * 60 * 1000;
        const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;
        
        const windowStart = new Date(now.getTime() + SIX_HOURS_MS - FIFTEEN_MINUTES_MS);
        const windowEnd = new Date(now.getTime() + SIX_HOURS_MS);

        // Find all reservations that meet the criteria
        const reservationsToRemind = await Reservation.findAll({
            where: {
            status: 'soft',
            reminderSentAt: null, // Critical: only find those who haven't received a reminder
            expiresAt: {
                [Op.between]: [windowStart, windowEnd],
            },
            },
            include: [
            { model: User, as: 'user', required: true },
            { model: Car, as: 'car', required: true },
            ],
        });

        if (reservationsToRemind.length === 0) {
            console.log('No reservations found needing a reminder in this window.');
            return;
        }

        console.log(`Found ${reservationsToRemind.length} reservation(s) to remind.`);

        // Process each reservation
        for (const reservation of reservationsToRemind) {
            console.log(`Processing reminder for reservation #${reservation.id}`);
            
            // 1. Prepare the data for the notification template
            const notificationData = buildReservationNotificationData(
            reservation, 
            reservation.car, 
            reservation.user, 
            'guest'
            );

            // Generate a new, secure signupToken for the reminder email
            const signupToken = jwt.sign(
                {
                    userId: reservation.user.id,
                    reservationId: reservation.id
                }, 
                process.env.JWT_SECRET,
                { expiresIn: '6h' } // Token should be valid for at least the remaining time
            );

            // Add the token to the notification data payload
            notificationData.signupToken = signupToken;


            // Publish the reminder notification to the queue
            await publishGuestReminder(notificationData);

            // IMPORTANT: Update the reservation to mark that the reminder has been sent
            await reservation.update({ reminderSentAt: new Date() });
            
            console.log(`Reminder for reservation #${reservation.id} published and marked as sent.`);
        }
        } catch (error) {
            console.error('Error running guest reservation reminder job:', error);
        }
    });
};

const scheduleReservationExpiry = () => {
    // Runs every 5 minutes
    cron.schedule('*/5 * * * *', async () => {
        console.log(`[${new Date().toISOString()}] Running job to expire old soft reservations...`);
        
        try {
            const now = new Date();
    
            // Find all 'soft' reservations where the expiration date is in the past
            const [updatedCount] = await Reservation.update(
                { 
                    status: 'canceled',
                    notes: literal(`CONCAT(COALESCE(notes, ''), ' | Canceled by system: soft reservation expired at ${now.toISOString()}')`)
                },
                {
                    where: {
                        status: 'soft',
                        expiresAt: {
                            [Op.lt]: now, 
                        },
                    },
                }
            );
        
            if (updatedCount > 0) {
                console.log(`Successfully expired and canceled ${updatedCount} soft reservation(s).`);
            } else {
                console.log('No soft reservations to expire.');
            }
        } catch (error) {
            console.error('Error running reservation expiry job:', error);
        }
    });
};



module.exports = { scheduleGuestReminders, scheduleReservationExpiry };