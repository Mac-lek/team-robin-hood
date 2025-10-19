const { createClient } = require('@supabase/supabase-js');
const { User } = require("../../models");
const {supabaseAdmin} = require("./../../lib/superBaseAdmin");
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
const jwt = require("jsonwebtoken");
const { publishNotificationSafe, publishWelcomeEmail, buildWelcomeNotificationData } = require('../../services/notifications/notificationPublisher');


// -------------------- SIGNUP --------------------
exports.signup = async (req, res) => {
    try {
        const {
            firstName,
            lastName,
            email,
            password,
            phoneNumber,
            dateOfBirth,
            emergencyContact,
            address,
            driverLicenseNumber,
            accountType // Allow accountType to be passed in the request body
        } = req.body;

        // Validate required fields
        if (!firstName || !lastName || !email || !password) {
            return res.status(400).json({ error: 'All required fields must be provided' });
        }

        // Validate accountType (optional: restrict to specific roles)
        const validAccountTypes = ['customer', 'admin', 'owner'];
        if (accountType && !validAccountTypes.includes(accountType)) {
            return res.status(400).json({ error: 'Invalid account type' });
        }

        // Check if the user exists locally
        const existingUser = await User.findOne({ where: { email } });

        if (existingUser) {
            // Case 1: Guest trying to upgrade to full customer
            if (existingUser.accountType === 'guest') {
                let { data, error } = await supabase.auth.signUp({ 
                  email, 
                  password, 
                  options: {
                    emailRedirectTo: `${process.env.WEBSITE_URL}/signin`
                } });

                // If the Supabase account already exists, sign in instead of failing
                if (error && error.message.toLowerCase().includes('already registered')) {
                    const loginResult = await supabase.auth.signInWithPassword({ email, password });
                    if (loginResult.error) return res.status(400).json({ error: loginResult.error.message });
                    data = loginResult.data;
                }

                //  Any other signup error → return
                if (error && !error.message.toLowerCase().includes('already registered')) {
                    return res.status(400).json({ error: error.message });
                }

                const supabaseUser = data.user;

                // 🧱 Upgrade the guest to a full verified customer
                await existingUser.update({
                    supabaseId: supabaseUser.id,
                    firstName,
                    lastName,
                    phoneNumber,
                    dateOfBirth,
                    emergencyContact: emergencyContact || null,
                    address: address || null,
                    driverLicenseNumber: driverLicenseNumber || null,
                    accountType: accountType || 'customer', // Default to 'customer' if not provided
                    isVerified: true,
                });

                return res.status(200).json({
                    message: 'Guest account upgraded to full customer account successfully',
                    supabaseUser,
                    localUser: existingUser,
                });
            }

            // 🧱 Case 2: Already a registered full customer or admin
            return res.status(400).json({ error: 'Email already in use' });
        }

        // 🧩 Case 3: Fresh new user (no guest record)
        let { data, error } = await supabase.auth.signUp({ 
          email, 
          password, 
          options: {
            emailRedirectTo: `${process.env.WEBSITE_URL}/signin`}
        });
        if (error && error.message.toLowerCase().includes('already registered')) {
            const loginResult = await supabase.auth.signInWithPassword({ email, password });
            if (loginResult.error) return res.status(400).json({ error: loginResult.error.message });
            data = loginResult.data;
        } else if (error) {
            return res.status(400).json({ error: error.message });
        }

        const supabaseUser = data.user;

        const localUser = await User.create({
            supabaseId: supabaseUser.id,
            firstName,
            lastName,
            email,
            phoneNumber: phoneNumber || null,
            dateOfBirth: dateOfBirth || null,
            emergencyContact: emergencyContact || null,
            address: address || null,
            driverLicenseNumber: driverLicenseNumber || null,
            accountType: accountType || 'customer', // Default to 'customer' if not provided
            isVerified: true,
        });

        return res.status(201).json({
            message: 'User registered successfully',
            supabaseUser,
            localUser,
        });
    } catch (error) {
        console.error('Signup Error:', error);

        // Handle unique constraint errors gracefully
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(400).json({ error: 'A user with that unique field already exists' });
        }

        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.completeGuestSignup = async (req, res) => {
  try {
    const { token, password } = req.body;

    if (!token || !password) {
      return res.status(400).json({ error: 'Token and password are required' });
    }

    // 1️⃣ Decode guest signup token (generated during reservation)
    const { userId, reservationId } = jwt.verify(token, process.env.JWT_SECRET);

    // 2️⃣ Find the local guest user
    const localUser = await User.findByPk(userId);
    if (!localUser || localUser.accountType !== 'guest') {
      return res.status(404).json({
        message: 'Guest account not found or already activated.',
      });
    }

    // 3️⃣ Create Supabase user account (email confirmed immediately)
    const { data: createdUser, error: createError } = await supabaseAdmin.auth.admin.createUser({
      email: localUser.email,
      password,
      email_confirm: true,
      user_metadata: {
        from_guest: true,
        reservationId,
      },
    });

    if (createError) {
      console.error('Admin signup error:', createError);
      return res.status(400).json({ message: 'Failed to create guest user.' });
    }

    const supabaseUser = createdUser.user;

    // 4️⃣ Upgrade guest → customer in your local DB
    await localUser.update({
      supabaseId: supabaseUser.id,
      accountType: 'customer',
      isVerified: true,
    });

    // 5️⃣ Sign the user in immediately via the normal Supabase client
    const { data: sessionData, error: signInError } = await supabase.auth.signInWithPassword({
      email: localUser.email,
      password,
    });

    if (signInError) {
      console.error('Supabase signIn error:', signInError);
      return res.status(200).json({
        message: 'Account created, but automatic login failed. Please log in manually.',
      });
    }

    const accessToken = sessionData.session.access_token;

    const notificationData = buildWelcomeNotificationData(localUser, reservationId);
    publishNotificationSafe(publishWelcomeEmail, notificationData);

    // 6️⃣ Success response
    return res.status(200).json({
      message: 'Account created successfully! You are now logged in.',
      token: accessToken,
      user: {
        id: supabaseUser.id,
        email: localUser.email,
        firstName: localUser.firstName,
      },
      reservationId,
    });

  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return res.status(401).json({
        message: 'This signup link has expired. Please create a new reservation.',
      });
    }
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({ message: 'This signup link is invalid.' });
    }

    console.error('Error completing guest signup:', error);
    return res.status(500).json({ message: 'An internal error occurred.' });
  }
};



// -------------------- LOGIN --------------------
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) return res.status(401).json({ error: error.message });

       
        res.cookie('supabase_access_token', data.session.access_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: data.session.expires_in * 1000,
        });

        const supabaseUser = data.user;
        const localUser = await User.findOne({ where: { supabaseId: supabaseUser.id } });

        
        res.status(200).json({
            message: 'Logged in successfully!',
            accessToken: data.session.access_token, // Add this line
            supabaseUser,
            localUser
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// -------------------- LOGOUT --------------------
exports.logout = async (req, res) => {
    try {
        const { error } = await supabase.auth.signOut();
        if (error) return res.status(400).json({ error: error.message });

        res.clearCookie('supabase_access_token');
        res.status(200).json({ message: 'Logged out successfully!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// -------------------- FORGOT PASSWORD --------------------
exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) return res.status(400).json({ error: 'Email is required' });

        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${process.env.WEBSITE_URL}/reset-password`
        });

        if (error) return res.status(400).json({ error: error.message });

        res.status(200).json({ message: 'Password reset email sent successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// -------------------- RESET PASSWORD --------------------
exports.resetPassword = async (req, res) => {
    try {
        const { password, access_token } = req.body;
        if (!password || !access_token) {
            return res.status(400).json({ error: 'Password and access token are required' });
        }

        const supabaseWithAuth = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY, {
            global: { headers: { Authorization: `Bearer ${access_token}` } }
        });

        const { data, error } = await supabaseWithAuth.auth.updateUser({ password });
        if (error) return res.status(400).json({ error: error.message });

        res.status(200).json({ message: 'Password reset successfully', user: data.user });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
