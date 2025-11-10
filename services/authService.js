const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Hàm tạo JWT Token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '1h',
    });
};

// Logic đăng ký
const registerUser = async (userData) => {
    const { username, email, password, name, phone } = userData;

    let user = await User.findOne({ $or: [{ email }, { username }] });
    if (user) {
        throw new Error('User or Email already exists'); 
    }

    user = new User({ username, email, password, name, phone });
    await user.save();

    const token = generateToken(user._id);
    return { token, name: user.name, email: user.email };
};

// Logic đăng nhập
const loginUser = async (email, password) => {
    const user = await User.findOne({ email });

    if (!user || !(await user.matchPassword(password))) {
        throw new Error('Invalid Credentials');
    }

    const token = generateToken(user._id);
    return { token, name: user.name, email: user.email };
};

// Logic lấy hồ sơ người dùng (chỉ cần ID)
const getUserProfile = async (userId) => {
    // Tìm và loại bỏ mật khẩu
    const user = await User.findById(userId).select('-password');
    if (!user) {
        throw new Error('User not found');
    }
    return user;
};

// Logic cập nhật hồ sơ
const updateUserProfile = async (userId, updateData) => {
    let user = await User.findById(userId);

    if (!user) {
        throw new Error('User not found');
    }

    // Cập nhật các trường
    user.name = updateData.name || user.name;
    user.phone = updateData.phone || user.phone;
    user.username = updateData.username || user.username;
    user.email = updateData.email || user.email;

    await user.save();
    
    // Trả về đối tượng không có mật khẩu
    user.password = undefined; 
    return user;
};

module.exports = {
    registerUser,
    loginUser,
    getUserProfile,
    updateUserProfile,
};