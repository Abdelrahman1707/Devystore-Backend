const User = require('../models/user.model');

const jwt = require('jsonwebtoken')
const signToken = (user) => {
    const { _id, name, role } = user;

    return jwt.sign(
        { _id, name, role },
        process.env.SECRET_KEY,
        { expiresIn: process.env.JWT_EXPIRES_IN }
    );
};
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        const isCorrect = await user.isCorrectPassword(password);
        if (!isCorrect) {
            return res.status(401).json({ message: 'Wrong email or password' });
        }
        const token = signToken(user);
        res.status(200).json({
            message: 'You are logged in',
            token
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const user = await User.create({ name, email, password, role: 'user' });
        const token = signToken(user);
        res.status(201).json({ message: 'User registered successfully', token });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};