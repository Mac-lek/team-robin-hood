const { createClient } = require('@supabase/supabase-js');
const { User } = require("../../models");

// Supabase client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// Helper: extract token from cookie or Authorization header
function getAccessToken(req) {
    return req.cookies?.supabase_access_token || req.headers.authorization?.split(' ')[1];
}

// -------------------- SIGNUP --------------------
exports.signup = async (req, res) => {
    try {
        const { firstName, lastName, email, password, phoneNumber, dateOfBirth, driverLicenseNumber, address, emergencyContact } = req.body;

        if (!firstName || !lastName || !email || !password || !phoneNumber || !dateOfBirth || !driverLicenseNumber || !address || !emergencyContact) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) return res.status(400).json({ error: error.message });

        const supabaseUser = data.user;

        const localUser = await User.create({
            supabaseId: supabaseUser.id,
            firstName,
            lastName,
            email,
            phoneNumber,
            dateOfBirth,
            driverLicenseNumber,
            address,
            emergencyContact
        });

        res.status(201).json({ supabaseUser, localUser });
    } catch (error) {
        console.error('Signup Error:', error);
        res.status(500).json({ error: error.message });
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

// -------------------- GET PROFILE --------------------
exports.getProfile = async (req, res) => {
    try {
        const token = getAccessToken(req);
        if (!token) return res.status(401).json({ error: 'Missing auth token' });

        const { data, error } = await supabase.auth.getUser(token);
        if (error) return res.status(401).json({ error: error.message });

        const supabaseUser = data.user;
        let localUser = await User.findOne({ where: { supabaseId: supabaseUser.id } });

        if (!localUser) {
            localUser = await User.create({
                supabaseId: supabaseUser.id,
                email: supabaseUser.email,
                firstName: 'Pending',
                lastName: 'Pending',
                phoneNumber: 'Pending',
                emergencyContact: 'Pending'
            });
        }

        res.status(200).json({ user: localUser });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// -------------------- UPDATE PROFILE --------------------
exports.updateProfile = async (req, res) => {
    try {
        const token = getAccessToken(req);
        if (!token) return res.status(401).json({ error: 'Missing auth token' });

        const { data: userData, error: userError } = await supabase.auth.getUser(token);
        if (userError) return res.status(401).json({ error: userError.message });

        const supabaseUser = userData.user;

        const { firstName, lastName, phoneNumber, dateOfBirth, driverLicenseNumber, address, emergencyContact } = req.body;

        let localUser = await User.findOne({ where: { supabaseId: supabaseUser.id } });
        if (!localUser) return res.status(404).json({ error: 'User not found' });

        const updatedUser = await localUser.update({
            firstName: firstName || localUser.firstName,
            lastName: lastName || localUser.lastName,
            phoneNumber: phoneNumber || localUser.phoneNumber,
            dateOfBirth: dateOfBirth || localUser.dateOfBirth,
            driverLicenseNumber: driverLicenseNumber || localUser.driverLicenseNumber,
            address: address || localUser.address,
            emergencyContact: emergencyContact || localUser.emergencyContact
        });

        res.status(200).json({ message: 'Profile updated successfully', user: updatedUser });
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

        const localUser = await User.findOne({ where: { supabaseId: data.user.id } });
        if (localUser) {
            // Optionally update hashed password locally
            // await localUser.update({ password: hashedPassword });
        }

        res.status(200).json({ message: 'Password reset successfully', user: data.user });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};