const { createClient } = require('@supabase/supabase-js');
const { User } = require("../../models");

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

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
                let { data, error } = await supabase.auth.signUp({ email, password });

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
        let { data, error } = await supabase.auth.signUp({ email, password });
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

        res.status(200).json({ message: 'Logged in successfully!', supabaseUser, localUser });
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
            redirectTo: `${process.env.CLIENT_URL}/reset-password`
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
