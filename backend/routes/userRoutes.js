const express = require('express');
const router = express.Router();
const { getProfile, getDashboard, getDownloadHistory, updateProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.get('/dashboard', protect, getDashboard);
router.get('/downloads', protect, getDownloadHistory);
router.patch('/profile', protect, updateProfile);
router.get('/:name/profile', getProfile);

module.exports = router;
