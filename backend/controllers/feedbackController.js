const Feedback = require('../models/Feedback');

// @route GET /api/feedback/:materialId
const getFeedback = async (req, res) => {
  try {
    const reviews = await Feedback.find({ materialId: req.params.materialId })
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route POST /api/feedback/:materialId  (protected)
const addFeedback = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const userName = req.user.name;

    if (!rating) return res.status(400).json({ message: 'Rating is required' });

    // Upsert: replace existing review from same user
    const review = await Feedback.findOneAndUpdate(
      { materialId: req.params.materialId, userName },
      { rating, comment, materialId: req.params.materialId, userName },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route DELETE /api/feedback/:materialId/:reviewId (protected)
const deleteFeedback = async (req, res) => {
  try {
    const review = await Feedback.findById(req.params.reviewId);
    if (!review) return res.status(404).json({ message: 'Review not found' });
    if (review.userName !== req.user.name)
      return res.status(403).json({ message: 'Not authorized' });
    await review.deleteOne();
    res.json({ message: 'Review deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getFeedback, addFeedback, deleteFeedback };
