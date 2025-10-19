const { getChannel } = require('../../utils/rabbitmq');
const { 
  getGuestSoftReservationTemplate, 
  getGuestReminderTemplate, 
  getLoggedInUserReservationTemplate,
  getGuestReservationOverrideTemplate,
  getWelcomeEmailTemplate,
  // getPaymentSuccessTemplate,
  // getPaymentFailureTemplate, 
} = require('../../utils/emailTemplates');

const { 
  getPaymentSuccessTemplate,
  getPaymentFailureTemplate
} = require('../../utils/emailTemplates');


// Generic notification publisher
async function publishNotification(notification) {
  try {
    const channel = getChannel();
    await channel.assertQueue('notifications', { durable: true });
    channel.sendToQueue('notifications', Buffer.from(JSON.stringify(notification)), { persistent: true });
    console.log(`Notification published: ${notification.type} to ${notification.to}`);
  } catch (error) {
    console.error('Failed to publish notification:', error);
    throw error;
  }
}

// Generic notification builder (legacy support)
function buildNotification({ type, title, message, to, sent_via, channel }) {
  return { type, title, message, to, sent_via: sent_via || channel };
}

// Reservation-specific notification builders
async function publishGuestSoftReservation(reservationData) {
  try {
    const template = getGuestSoftReservationTemplate(reservationData);
    
    const notification = {
      type: 'guest_soft_reservation',
      to: reservationData.email,
      sent_via: 'email',
      subject: template.subject,
      html: template.html,
      text: template.text,
      reservationId: reservationData.reservationId,
      userId: reservationData.userId,
      metadata: {
        reservationType: 'guest',
        status: 'soft',
        expirationTime: reservationData.expirationTime
      }
    };

    await publishNotification(notification);
    return notification;
  } catch (error) {
    console.error('Failed to publish guest soft reservation notification:', error);
    throw error;
  }
}

async function publishGuestReminder(reservationData) {
  try {
    const template = getGuestReminderTemplate(reservationData);
    
    const notification = {
      type: 'guest_reminder',
      to: reservationData.email,
      sent_via: 'email',
      subject: template.subject,
      html: template.html,
      text: template.text,
      reservationId: reservationData.reservationId,
      userId: reservationData.userId,
      metadata: {
        reservationType: 'guest',
        status: 'soft',
        reminderType: 'expiration_warning'
      }
    };

    await publishNotification(notification);
    return notification;
  } catch (error) {
    console.error('Failed to publish guest reminder notification:', error);
    throw error;
  }
}

async function publishLoggedInUserReservation(reservationData) {
  try {
    const template = getLoggedInUserReservationTemplate(reservationData);
    
    const notification = {
      type: 'logged_in_reservation',
      to: reservationData.email,
      sent_via: 'email',
      subject: template.subject,
      html: template.html,
      text: template.text,
      reservationId: reservationData.reservationId,
      userId: reservationData.userId,
      metadata: {
        reservationType: 'personal_account',
        status: 'pending',
        requiresPayment: true
      }
    };

    await publishNotification(notification);
    return notification;
  } catch (error) {
    console.error('Failed to publish logged-in user reservation notification:', error);
    throw error;
  }
}

// Publish success notification
async function publishPaymentSuccess(data) {
  try {
    const template = getPaymentSuccessTemplate(data);
    const notification = {
      type: 'payment_success',
      to: data.email,
      sent_via: 'email',
      subject: template.subject,
      html: template.html,
      text: template.text,
      reservationId: data.reservationId,
      userId: data.userId,
      metadata: {
        status: 'confirmed',
        amount: data.amount
      }
    };
    await publishNotification(notification);
    return notification;
  } catch (error) {
    console.error('Failed to publish payment success notification:', error);
  }
}

// Publish failure notification
async function publishPaymentFailure(data) {
  try {
    const template = getPaymentFailureTemplate(data);
    const notification = {
      type: 'payment_failure',
      to: data.email,
      sent_via: 'email',
      subject: template.subject,
      html: template.html,
      text: template.text,
      reservationId: data.reservationId,
      userId: data.userId,
      metadata: {
        status: 'failed',
        reason: data.failureReason
      }
    };
    await publishNotification(notification);
    return notification;
  } catch (error) {
    console.error('Failed to publish payment failure notification:', error);
  }
}

// Helper function to build reservation data for notifications
function buildReservationNotificationData(reservation, car, user, reservationType) {
  const reservationDetails = {
    startDate: reservation.startDate,
    endDate: reservation.endDate,
    pickupLocation: reservation.pickupLocation,
    dropoffLocation: reservation.dropoffLocation,
    totalDays: reservation.totalDays
  };

  const carDetails = {
    make: car.make,
    model: car.model,
    year: car.year,
    color: car.color,
    location: car.location
  };

  const baseData = {
    reservationId: reservation.id,
    userId: user.id,
    firstName: user.firstName,
    email: user.email,
    carDetails,
    reservationDetails,
    totalCost: reservation.totalCost
  };

  // Add type-specific data
  if (reservationType === 'guest') {
    return {
      ...baseData,
      expirationTime: reservation.expiresAt ? new Date(reservation.expiresAt).toLocaleString() : null,
      timeRemaining: reservation.expiresAt ? Math.ceil((new Date(reservation.expiresAt) - new Date()) / (1000 * 60 * 60)) : null
    };
  }

  return baseData;
}

// Non-blocking notification publisher (doesn't throw errors)
async function publishNotificationSafe(notificationFunction, ...args) {
  try {
    await notificationFunction(...args);
  } catch (error) {
    console.error('Safe notification publish failed:', error);
    // Don't throw - this ensures notifications don't break the main flow
  }
}

async function publishGuestReservationOverride(reservationData) {
  try {
    const template = getGuestReservationOverrideTemplate(reservationData);
    
    const notification = {
      type: 'guest_reservation_override',
      to: reservationData.email,
      sent_via: 'email',
      subject: template.subject,
      html: template.html,
      text: template.text,
      reservationId: reservationData.reservationId,
      userId: reservationData.userId,
      metadata: {
        reservationType: 'guest',
        status: 'canceled',
        cancelReason: 'overridden_by_paid_user'
      }
    };

    await publishNotification(notification);
    return notification;
  } catch (error) {
    console.error('Failed to publish guest reservation override notification:', error);
    throw error;
  }
}

async function publishWelcomeEmail(user, reservationId) {
  try {
    const template = getWelcomeEmailTemplate({
      firstName: user.firstName,
      reservationId,
      email: user.email
    });

    const notification = {
      type: 'welcome_email',
      to: user.email,
      sent_via: 'email',
      subject: template.subject,
      html: template.html,
      text: template.text,
      userId: user.id,
      metadata: {
        reservationId,
        event: 'guest_signup_complete'
      }
    };

    await publishNotification(notification);
    return notification;
  } catch (error) {
    console.error('Failed to publish welcome email:', error);
    throw error;
  }
}

function buildWelcomeNotificationData(user, reservationId) {
  return {
    firstName: user.firstName,
    reservationId,
    email: user.email
  };
}


module.exports = { 
  publishNotification, 
  buildNotification,
  publishGuestSoftReservation,
  publishGuestReminder,
  publishLoggedInUserReservation,
  buildReservationNotificationData,
  publishNotificationSafe,
  publishGuestReservationOverride,
  publishWelcomeEmail,
  buildWelcomeNotificationData,
  publishPaymentSuccess,
  publishPaymentFailure
};