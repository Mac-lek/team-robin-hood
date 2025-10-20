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


exports.getAllUsers = async (req, res) => {
  try {
    const localUser = req.user;

    // Only admins can access this endpoint
    if (!localUser || localUser.accountType !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admins only.' });
    }

    // Optional query parameters: ?page=1&limit=10&search=john
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const offset = (page - 1) * limit;
    const search = req.query.search || '';

    const where = {};
    if (search) {
      where[Op.or] = [
        { firstName: { [Op.iLike]: `%${search}%` } },
        { lastName: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } },
        { phoneNumber: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const { count, rows: users } = await User.findAndCountAll({
      where,
      attributes: [
        'id',
        'firstName',
        'lastName',
        'email',
        'phoneNumber',
        'accountType',
        'createdAt',
      ],
      limit,
      offset,
      order: [['createdAt', 'DESC']],
    });

    res.status(200).json({
      total: count,
      page,
      pages: Math.ceil(count / limit),
      users,
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'Failed to fetch users', error: error.message });
  }
};
