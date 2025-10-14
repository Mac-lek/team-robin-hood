const { User } = require("../../models");

// -------------------- GET PROFILE --------------------
exports.getProfile = async (req, res) => {
    try {
        console.log('req.user:', req.user);

        if (!req.user) {
            return res.status(403).json({ error: 'User not authenticated.' });
        }

        const supabaseUser = req.user;
        let localUser = await User.findOne({ where: { supabaseId: supabaseUser.id } });

        if (!localUser) {
            localUser = await User.create({
                supabaseId: supabaseUser.id,
                email: supabaseUser.email,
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
        const supabaseUser = req.user;
        const { firstName, lastName, phoneNumber, dateOfBirth } = req.body;

        let localUser = await User.findOne({ where: { supabaseId: supabaseUser.id } });
        if (!localUser) return res.status(404).json({ error: 'User not found' });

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
