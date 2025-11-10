const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const profileController = require('../controllers/profileController');

router.get('/me', protect, profileController.getProfile);
router.put('/', protect, profileController.updateProfile);

module.exports = router;