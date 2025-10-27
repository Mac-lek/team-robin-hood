const nodemailer = require('nodemailer');

// Email template configurations
const EMAIL_CONFIG = {
  companyName: 'CarConnect Rental',
  supportEmail: process.env.SUPPORT_EMAIL || 'support@carconnect.com',
  supportPhone: process.env.SUPPORT_PHONE || '+234-XXX-XXXX',
  websiteUrl: process.env.WEBSITE_URL || 'https://carconnect.com',
  logoUrl: process.env.LOGO_URL || 'https://carconnect.com/logo.png',
  primaryColor: '#22c55e', // Green color matching dashboard
  secondaryColor: '#f8fafc',
  textColor: '#1f2937'
};

// Base HTML template with inline CSS for email compatibility
const getBaseTemplate = (content, subject) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${subject}</title>
    <style>
        body { 
            margin: 0; 
            padding: 0; 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
            background-color: #f8fafc;
            line-height: 1.6;
        }
        .container { 
            max-width: 600px; 
            margin: 0 auto; 
            background-color: #ffffff; 
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .header { 
            background-color: ${EMAIL_CONFIG.primaryColor}; 
            color: white; 
            padding: 20px; 
            text-align: center; 
        }
        .header h1 { 
            margin: 0; 
            font-size: 24px; 
            font-weight: 600;
        }
        .content { 
            padding: 30px; 
            color: ${EMAIL_CONFIG.textColor};
        }
        .car-details { 
            background-color: #f8fafc; 
            border-radius: 8px; 
            padding: 20px; 
            margin: 20px 0; 
            border-left: 4px solid ${EMAIL_CONFIG.primaryColor};
        }
        .car-details h3 { 
            margin-top: 0; 
            color: ${EMAIL_CONFIG.primaryColor}; 
            font-size: 18px;
        }
        .detail-row { 
            display: flex; 
            justify-content: space-between; 
            margin: 8px 0; 
            padding: 5px 0;
        }
        .detail-label { 
            font-weight: 600; 
            color: #6b7280; 
        }
        .detail-value { 
            color: ${EMAIL_CONFIG.textColor}; 
        }
        .cta-button { 
            display: inline-block; 
            background-color: ${EMAIL_CONFIG.primaryColor}; 
            color: white; 
            padding: 15px 30px; 
            text-decoration: none; 
            border-radius: 6px; 
            font-weight: 600; 
            margin: 20px 0; 
            text-align: center;
            transition: background-color 0.3s ease;
        }
        .cta-button:hover { 
            background-color: #16a34a; 
            color: white;
        }
        .warning-box { 
            background-color: #fef3c7; 
            border: 1px solid #f59e0b; 
            border-radius: 6px; 
            padding: 15px; 
            margin: 20px 0; 
        }
        .warning-box h4 { 
            margin-top: 0; 
            color: #92400e; 
        }
        .footer { 
            background-color: #f8fafc; 
            padding: 20px; 
            text-align: center; 
            color: #6b7280; 
            font-size: 14px; 
        }
        .footer a { 
            color: ${EMAIL_CONFIG.primaryColor}; 
            text-decoration: none; 
        }
        .reservation-id { 
            background-color: #e5e7eb; 
            padding: 10px; 
            border-radius: 4px; 
            font-family: monospace; 
            font-size: 16px; 
            text-align: center; 
            margin: 15px 0; 
        }
        @media only screen and (max-width: 600px) {
            .container { margin: 10px; }
            .content { padding: 20px; }
            .detail-row { flex-direction: column; }
            .detail-label { margin-bottom: 5px; }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>${EMAIL_CONFIG.companyName}</h1>
        </div>
        <div class="content">
            ${content}
        </div>
        <div class="footer">
            <p>Questions? Reply to this email or call us at ${EMAIL_CONFIG.supportPhone}</p>
            <p>© 2024 ${EMAIL_CONFIG.companyName}. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
`;

// Template for guest soft reservation confirmation
const getGuestSoftReservationTemplate = (data) => {
    const { firstName, carDetails, reservationDetails, totalCost, expirationTime, signupToken } = data;
    const completeSignupUrl = `${EMAIL_CONFIG.websiteUrl}/complete-guest-signup?token=${signupToken}`;

    const content = `
        <h2>🚗 Your Car is Reserved - Action Required!</h2>
        <p>Hi ${firstName},</p>
        <p>Great news! We've temporarily reserved your car for your upcoming trip.</p>
        
        <div class="car-details">
            <h3>🚗 CAR DETAILS</h3>
            <div class="detail-row">
                <span class="detail-label">Vehicle:</span>
                <span class="detail-value">${carDetails.year} ${carDetails.make} ${carDetails.model}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Color:</span>
                <span class="detail-value">${carDetails.color}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Pickup Location:</span>
                <span class="detail-value">${reservationDetails.pickupLocation}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Drop-off Location:</span>
                <span class="detail-value">${reservationDetails.dropoffLocation}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Rental Period:</span>
                <span class="detail-value">${reservationDetails.startDate} to ${reservationDetails.endDate} (${reservationDetails.totalDays} days)</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Total Cost:</span>
                <span class="detail-value"><strong>₦${totalCost.toLocaleString()}</strong></span>
            </div>
        </div>
        
        <div class="warning-box">
            <h4>⚠️ IMPORTANT: Secure Your Reservation</h4>
            <p>You have <strong>12 hours</strong> to secure this reservation by creating an account and completing payment. After this time, your reservation will be canceled. Also note that a registered user can override your payment.</p>
            <p><strong>Expires:</strong> ${expirationTime}</p>
        </div>
        
        <div style="text-align: center;">
            <a href="${completeSignupUrl}" 
            class="cta-button">Create Account & Complete Reservation</a>
        </div>
        
        <h3>✅ NEXT STEPS:</h3>
        <ol>
            <li>Create your account using <strong>${data.email}</strong></li>
            <li>Receive your pickup instructions after account confirmation</li>
        </ol>
        
        <p>If you have any questions about your reservation, please don't hesitate to contact us.</p>
    `;
    
    return {
        subject: `🚗 Your ${carDetails.year} ${carDetails.make} ${carDetails.model} is Reserved - Complete Your Booking`,
        html: getBaseTemplate(content, `Reservation Confirmation - ${carDetails.make} ${carDetails.model}`),
        text: `
Hi ${firstName},

Great news! We've temporarily reserved your car for your upcoming trip.

CAR DETAILS:
• ${carDetails.year} ${carDetails.make} ${carDetails.model} (${carDetails.color})
• Pickup: ${reservationDetails.pickupLocation}
• Drop-off: ${reservationDetails.dropoffLocation}
• Dates: ${reservationDetails.startDate} to ${reservationDetails.endDate} (${reservationDetails.totalDays} days)
• Total Cost: ₦${totalCost.toLocaleString()}

⚠️ IMPORTANT: You have 12 hours to secure this reservation by creating an account and completing payment. After this time,your reservation will be canceled. Also note that a registered user can override your payment.

Expires: ${expirationTime}

✅ NEXT STEPS:
1. Create your account using ${data.email}
2. Receive your pickup instructions after account confirmation

Create Account: ${completeSignupUrl}
Questions? Reply to this email or call us at ${EMAIL_CONFIG.supportPhone}

Best regards,
${EMAIL_CONFIG.companyName}
    `
  };
};

// Template for welcoming a new user after guest signup
const getWelcomeEmailTemplate = (data) => {
  const { firstName, reservationId } = data;
  const paymentUrl = `${EMAIL_CONFIG.websiteUrl}/payment?reservation=${reservationId}`;

  const content = `
    <h2>✅ Welcome Aboard, ${firstName}!</h2>
    <p>Your CarConnect account has been successfully created. We're thrilled to have you with us!</p>
    <p>Your car is still on hold, and the final step is to complete the payment to confirm your booking.</p>
    
    <div class="warning-box">
        <h4>Next Step: Confirm Your Booking</h4>
        <p>Please complete your payment to finalize your reservation. Your 12-hour hold is still active.</p>
    </div>
    
    <div style="text-align: center;">
        <a href="${paymentUrl}" 
           class="cta-button">Complete Your Reservation Payment</a>
    </div>
    
    <p>Once payment is complete, you'll receive a final confirmation with all your trip details. Welcome to the CarConnect family!</p>
  `;
  
  return {
    subject: `Welcome to CarConnect! Let's Finalize Your Reservation`,
    html: getBaseTemplate(content, `Welcome to CarConnect!`),
    text: `
Hi ${firstName},

Welcome to CarConnect! Your account has been successfully created.

Next Step: Confirm Your Booking
Your car is still on hold. Please complete your payment to finalize your reservation. Your 12-hour hold is still active.

Complete Payment Now: ${paymentUrl}

Once payment is complete, you'll receive a final confirmation with all your trip details.

Best regards,
${EMAIL_CONFIG.companyName}
    `
  };
};

// Template for guest reminder (6 hours remaining)
const getGuestReminderTemplate = (data) => {
    const { firstName, carDetails, reservationDetails, totalCost, timeRemaining, signupToken  } = data;
    const completeSignupUrl = `${EMAIL_CONFIG.websiteUrl}/complete-signup?token=${signupToken}`; // ✅ CORRECTED SECURE LINK

  
  const content = `
    <h2>⏰ Complete Your Reservation - ${timeRemaining} Hours Left!</h2>
    <p>Hi ${firstName},</p>
    <p>Don't miss out! Your car reservation expires soon.</p>
    
    <div class="car-details">
        <h3>🚗 YOUR RESERVED CAR</h3>
        <div class="detail-row">
            <span class="detail-label">Vehicle:</span>
            <span class="detail-value">${carDetails.year} ${carDetails.make} ${carDetails.model}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Rental Period:</span>
            <span class="detail-value">${reservationDetails.startDate} to ${reservationDetails.endDate}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Total Cost:</span>
            <span class="detail-value"><strong>₦${totalCost.toLocaleString()}</strong></span>
        </div>
    </div>
    
    <div class="warning-box">
        <h4>🚨 URGENT: Time Running Out!</h4>
        <p>Only <strong>${timeRemaining} hours</strong> left to secure your reservation!</p>
        <p>Another user can reserve this car if you don't act now.</p>
    </div>
    
    <div style="text-align: center;">
        <a href="${completeSignupUrl}" 
           class="cta-button">Complete Reservation Now</a>
    </div>
    
    <p>This is your final reminder. Don't let this great car slip away!</p>
  `;
  
  return {
    subject: `⏰ Final Reminder: Complete Your ${carDetails.make} ${carDetails.model} Reservation`,
    html: getBaseTemplate(content, `Reservation Reminder - ${carDetails.make} ${carDetails.model}`),
    text: `
Hi ${firstName},

Don't miss out! Your car reservation expires soon.

YOUR RESERVED CAR:
• ${carDetails.year} ${carDetails.make} ${carDetails.model}
• Rental Period: ${reservationDetails.startDate} to ${reservationDetails.endDate}
• Total Cost: ₦${totalCost.toLocaleString()}

🚨 URGENT: Only ${timeRemaining} hours left to secure your reservation!
Another user can reserve this car if you don't act now.

Complete Reservation: ${EMAIL_CONFIG.websiteUrl}/create-account?email=${encodeURIComponent(data.email)}&reservation=${data.reservationId}

This is your final reminder. Don't let this great car slip away!

Questions? Reply to this email or call us at ${EMAIL_CONFIG.supportPhone}

Best regards,
${EMAIL_CONFIG.companyName}
    `
  };
};

// Template for logged-in user reservation
const getLoggedInUserReservationTemplate = (data) => {
  const { firstName, carDetails, reservationDetails, totalCost, reservationId } = data;
  
  const content = `
    <h2>✅ Reservation Created Successfully!</h2>
    <p>Hi ${firstName},</p>
    <p>Your car reservation has been created successfully!</p>
    
    <div class="reservation-id">
        Reservation ID: #${reservationId}
    </div>
    
    <div class="car-details">
        <h3>🚗 RESERVATION DETAILS</h3>
        <div class="detail-row">
            <span class="detail-label">Vehicle:</span>
            <span class="detail-value">${carDetails.year} ${carDetails.make} ${carDetails.model}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Color:</span>
            <span class="detail-value">${carDetails.color}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Pickup Location:</span>
            <span class="detail-value">${reservationDetails.pickupLocation}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Drop-off Location:</span>
            <span class="detail-value">${reservationDetails.dropoffLocation}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Rental Period:</span>
            <span class="detail-value">${reservationDetails.startDate} to ${reservationDetails.endDate} (${reservationDetails.totalDays} days)</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Total Cost:</span>
            <span class="detail-value"><strong>₦${totalCost.toLocaleString()}</strong></span>
        </div>
    </div>
    
    <h3>✅ WHAT'S NEXT:</h3>
    <p>Your reservation has been successfully created! You'll receive a confirmation email with pickup instructions once your payment is processed.</p>
    
    <div style="text-align: center;">
        <a href="${EMAIL_CONFIG.websiteUrl}/dashboard?reservation=${reservationId}" 
           class="cta-button">View My Reservation</a>
    </div>
    
    <p>You can also manage your reservation anytime by logging into your account.</p>
  `;
  
  return {
    subject: `✅ Reservation #${reservationId} Created Successfully`,
    html: getBaseTemplate(content, `Reservation Created - ${carDetails.make} ${carDetails.model}`),
    text: `
Hi ${firstName},

Your car reservation has been created successfully!

RESERVATION #${reservationId}:
• ${carDetails.year} ${carDetails.make} ${carDetails.model} (${carDetails.color})
• Pickup: ${reservationDetails.pickupLocation}
• Drop-off: ${reservationDetails.dropoffLocation}
• Dates: ${reservationDetails.startDate} to ${reservationDetails.endDate} (${reservationDetails.totalDays} days)
• Total Cost: ₦${totalCost.toLocaleString()}

💳 PAYMENT REQUIRED:
Complete your payment to confirm this reservation.

View My Reservation: ${EMAIL_CONFIG.websiteUrl}/dashboard?reservation=${reservationId}

You can also manage your reservation anytime by logging into your account.

Questions? Reply to this email or call us at ${EMAIL_CONFIG.supportPhone}

Best regards,
${EMAIL_CONFIG.companyName}
    `
  };
};

// Template for guest reservation override notification
const getGuestReservationOverrideTemplate = (data) => {
  const { firstName, carDetails, reservationDetails, overrideDate } = data;
  
  const content = `
    <h2>❌ Reservation Update - Car No Longer Available</h2>
    <p>Hi ${firstName},</p>
    <p>We regret to inform you that your soft reservation has been overridden by a confirmed booking.</p>
    
    <div class="car-details">
        <h3>🚗 AFFECTED RESERVATION</h3>
        <div class="detail-row">
            <span class="detail-label">Vehicle:</span>
            <span class="detail-value">${carDetails.year} ${carDetails.make} ${carDetails.model}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Color:</span>
            <span class="detail-value">${carDetails.color}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Requested Dates:</span>
            <span class="detail-value">${reservationDetails.startDate} to ${reservationDetails.endDate}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Override Date:</span>
            <span class="detail-value">${overrideDate}</span>
        </div>
    </div>
    
    <div class="warning-box">
        <h4>💡 WHAT HAPPENED?</h4>
        <p>Another customer with an account completed payment for this vehicle during your 12-hour soft reservation window. Paid reservations take priority over soft holds.</p>
    </div>
    
    <h3>✅ WHAT YOU CAN DO:</h3>
    <ol>
        <li><strong>Browse Similar Cars:</strong> We have other great vehicles available for your dates</li>
        <li><strong>Create an Account:</strong> Get priority booking access and exclusive discounts</li>
        <li><strong>Set Price Alerts:</strong> Get notified when your preferred cars become available</li>
    </ol>
    
    <div style="text-align: center;">
        <a href="${EMAIL_CONFIG.websiteUrl}/cars?start=${encodeURIComponent(reservationDetails.startDate)}&end=${encodeURIComponent(reservationDetails.endDate)}" 
           class="cta-button">Browse Available Cars</a>
    </div>
    
    <p><strong>💰 Special Offer:</strong> Create an account now using code <strong>KONNECT</strong> and get 5% off your first confirmed booking!</p>
    
    <p>We apologize for any inconvenience. Our team is here to help you find the perfect alternative.</p>
  `;
  
  return {
    subject: `⚠️ Reservation Update - ${carDetails.make} ${carDetails.model} No Longer Available`,
    html: getBaseTemplate(content, `Reservation Override Notification`),
    text: `
Hi ${firstName},

We regret to inform you that your soft reservation has been overridden by a confirmed booking.

AFFECTED RESERVATION:
- ${carDetails.year} ${carDetails.make} ${carDetails.model} (${carDetails.color})
- Requested Dates: ${reservationDetails.startDate} to ${reservationDetails.endDate}
- Override Date: ${overrideDate}

💡 WHAT HAPPENED?
Another customer with an account completed payment for this vehicle during your 12-hour soft reservation window. Paid reservations take priority over soft holds.

✅ WHAT YOU CAN DO:
1. Browse Similar Cars: We have other great vehicles available for your dates
2. Create an Account: Get priority booking access and exclusive discounts
3. Set Price Alerts: Get notified when your preferred cars become available

Browse Available Cars: ${EMAIL_CONFIG.websiteUrl}/cars?start=${encodeURIComponent(reservationDetails.startDate)}&end=${encodeURIComponent(reservationDetails.endDate)}

💰 SPECIAL OFFER: Create an account now using code KONNECT and get 5% off your first confirmed booking!

We apologize for any inconvenience. Our team is here to help you find the perfect alternative.

Questions? Reply to this email or call us at ${EMAIL_CONFIG.supportPhone}

Best regards,
${EMAIL_CONFIG.companyName}
    `
  };
};


// Template for successful payment
const getPaymentSuccessTemplate = (data) => {
  const { firstName, amount, reservationId, carDetails, paymentDate } = data;

  const content = `
    <h2>💳 Payment Successful!</h2>
    <p>Hi ${firstName},</p>
    <p>Your payment of <strong>₦${amount.toLocaleString()}</strong> for your reservation has been successfully processed.</p>

    <div class="reservation-id">
        Reservation ID: #${reservationId}
    </div>

    <div class="car-details">
        <h3>🚗 BOOKED VEHICLE</h3>
        <div class="detail-row">
            <span class="detail-label">Vehicle:</span>
            <span class="detail-value">${carDetails.year} ${carDetails.make} ${carDetails.model}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Payment Date:</span>
            <span class="detail-value">${paymentDate}</span>
        </div>
    </div>

    <div class="warning-box">
        <h4>✅ Next Steps</h4>
        <p>Your booking is now confirmed. You will receive pickup details shortly.</p>
    </div>

    <div style="text-align: center;">
        <a href="${EMAIL_CONFIG.websiteUrl}/dashboard?reservation=${reservationId}" 
           class="cta-button">View My Reservation</a>
    </div>
  `;

  return {
    subject: `💳 Payment Confirmation - Reservation #${reservationId}`,
    html: getBaseTemplate(content, 'Payment Confirmation'),
    text: `
Hi ${firstName},

Your payment of ₦${amount.toLocaleString()} for Reservation #${reservationId} was successful.

Vehicle: ${carDetails.year} ${carDetails.make} ${carDetails.model}
Date: ${paymentDate}

Your booking is now confirmed. You can view your reservation on your dashboard:
${EMAIL_CONFIG.websiteUrl}/dashboard?reservation=${reservationId}

Thank you for choosing ${EMAIL_CONFIG.companyName}.
    `
  };
};

// Template for failed payment
const getPaymentFailureTemplate = (data) => {
  const { firstName, amount, reservationId, failureReason } = data;

  const content = `
    <h2>❌ Payment Failed</h2>
    <p>Hi ${firstName},</p>
    <p>Unfortunately, your payment of <strong>₦${amount.toLocaleString()}</strong> for Reservation #${reservationId} was not successful.</p>

    <div class="warning-box">
        <h4>Reason:</h4>
        <p>${failureReason || 'Unknown error occurred while processing your payment.'}</p>
    </div>

    <div style="text-align: center;">
        <a href="${EMAIL_CONFIG.websiteUrl}/payment?reservation=${reservationId}" 
           class="cta-button">Retry Payment</a>
    </div>

    <p>If you continue to experience issues, please contact our support team.</p>
  `;

  return {
    subject: `❌ Payment Failed - Reservation #${reservationId}`,
    html: getBaseTemplate(content, 'Payment Failed'),
    text: `
Hi ${firstName},

Your payment of ₦${amount.toLocaleString()} for Reservation #${reservationId} failed.

Reason: ${failureReason || 'Unknown error occurred.'}

Retry your payment here: ${EMAIL_CONFIG.websiteUrl}/payment?reservation=${reservationId}

If you continue having issues, please contact our support team at ${EMAIL_CONFIG.supportEmail}.
    `
  };
};


module.exports = {
  EMAIL_CONFIG,
  getGuestSoftReservationTemplate,
  getGuestReminderTemplate,
  getLoggedInUserReservationTemplate,
  getGuestReservationOverrideTemplate,
  getWelcomeEmailTemplate,
  getPaymentSuccessTemplate,
  getPaymentFailureTemplate,
};
