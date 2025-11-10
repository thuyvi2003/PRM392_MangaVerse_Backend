const authService = require('../services/authService');

// Xử lý GET /api/profile/me
const getProfile = async (req, res) => {
    // ID người dùng được lấy từ req.user (do middleware protect gán vào)
    try {
        const user = await authService.getUserProfile(req.user.id);
        res.json(user);
    } catch (error) {
        res.status(404).json({ msg: error.message });
    }
};

// Xử lý PUT /api/profile
const updateProfile = async (req, res) => {
    try {
        const updatedUser = await authService.updateUserProfile(req.user.id, req.body);
        res.json(updatedUser);
    } catch (error) {
        res.status(404).json({ msg: error.message });
    }
};

module.exports = {
    getProfile,
    updateProfile,
};