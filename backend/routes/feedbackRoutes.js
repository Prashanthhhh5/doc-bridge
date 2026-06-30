const express = require('express');
const router = express.Router({ mergeParams: true });
const { getFeedback, addFeedback, deleteFeedback } = require('../controllers/feedbackController');
const { protect } = require('../middleware/authMiddleware');

router.route('/:materialId').get(getFeedback).post(protect, addFeedback);
router.route('/:materialId/:reviewId').delete(protect, deleteFeedback);

module.exports = router;
