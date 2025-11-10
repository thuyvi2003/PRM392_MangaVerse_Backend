const authService = require('../services/authService');

// Xử lý POST /api/auth/register
const register = async (req, res) => {
    try {
        const result = await authService.registerUser(req.body);
        res.status(201).json(result);
    } catch (error) {
        // Xử lý lỗi từ Service
        res.status(400).json({ msg: error.message });
    }
};

// Xử lý POST /api/auth/login
const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const result = await authService.loginUser(email, password);
        res.json(result);
    } catch (error) {
        // Xử lý lỗi từ Service
        res.status(401).json({ msg: error.message });
    }
};

module.exports = {
    register,
    login,
};