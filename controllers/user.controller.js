const User = require('../models/user.model')


exports.createUser = (defaultRole) => {
    return async (req, res) => {
        try {
            const { name, email, password, role } = req.body;
            const finalRole = role || defaultRole || 'user';
            const user = await User.create({ name, email, password, role: finalRole });
            res.status(201).json({ message: 'User Created', data: user });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };
};

exports.getUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.status(200).json({ message: 'Users', data: users });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'Profile fetched', data: user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateProfile = async (req, res) => {
    try {
        const { name, email, phone, address, addresses } = req.body;
        const updateData = {};
        if (name !== undefined) updateData.name = name;
        if (email !== undefined) updateData.email = email;
        if (phone !== undefined) updateData.phone = phone;
        if (address !== undefined) updateData.address = address;
        if (addresses !== undefined) updateData.addresses = addresses;

        const user = await User.findByIdAndUpdate(
            req.user.id,
            updateData,
            { new: true, runValidators: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'Profile updated', data: user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
