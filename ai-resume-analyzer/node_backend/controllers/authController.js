const User = require('../models/User');

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ success: false, error: 'Please provide all fields' });
        }

        const userExists = await User.findOne({ where: { email } });
        if (userExists) {
            return res.status(400).json({ success: false, error: 'User already exists' });
        }

        // Simple registration (in a real app, hash the password using bcrypt)
        const user = await User.create({
            name,
            email,
            password
        });

        res.json({
            success: true,
            userId: user.id,
            name: user.name
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, error: 'Please provide email and password' });
        }

        // Simple login check
        const user = await User.findOne({ where: { email, password } });
        
        if (!user) {
            return res.status(401).json({ success: false, error: 'Invalid credentials' });
        }

        res.json({
            success: true,
            userId: user.id,
            name: user.name
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

module.exports = { registerUser, loginUser };
