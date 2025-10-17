const { User } = require("../../models");

// -------------------- GET PROFILE --------------------
exports.getProfile = async (req, res) => {
    try {
        console.log('req.user:', req.user, 'req.supabaseId:', req.supabaseId);

        // If the middleware already attached the local Sequelize user instance, return it.
        if (req.user && req.user.id) {
            return res.status(200).json({ user: req.user });
        }

        // Otherwise, try to locate or create the local user using the Supabase ID.
        const supabaseId = req.supabaseId || (req.user && req.user.supabaseId);
        if (!supabaseId) return res.status(403).json({ error: 'User not authenticated.' });

        let localUser = await User.findOne({ where: { supabaseId } });

        if (!localUser) {
            // Use any available email from req.user if present, otherwise undefined
            const email = (req.user && req.user.email) || undefined;
            localUser = await User.create({
                supabaseId,
                email,
                firstName: 'Pending',
                lastName: 'Pending',
                phoneNumber: 'Pending',
                dateOfBirth: null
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
        const { firstName, lastName, phoneNumber, dateOfBirth } = req.body;

        // Prefer the local user instance if the middleware attached it
        let localUser = req.user;
        if (!localUser) {
            const supabaseId = req.supabaseId;
            if (!supabaseId) return res.status(404).json({ error: 'User not found' });
            localUser = await User.findOne({ where: { supabaseId } });
            if (!localUser) return res.status(404).json({ error: 'User not found' });
        }

        const updatedUser = await localUser.update({
            firstName: firstName || localUser.firstName,
            lastName: lastName || localUser.lastName,
            phoneNumber: phoneNumber || localUser.phoneNumber,
            dateOfBirth: dateOfBirth || localUser.dateOfBirth
        });

        res.status(200).json({ message: 'Profile updated successfully', user: updatedUser });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};