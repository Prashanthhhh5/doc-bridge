const User = require('../models/User');
const Material = require('../models/Material');
const DownloadLog = require('../models/DownloadLog');
const Feedback = require('../models/Feedback');

// @route GET /api/users/:name/profile
const getProfile = async (req, res) => {
  try {
    const user = await User.findOne({ name: req.params.name }).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });

    const uploads = await Material.find({ uploadedBy: user.name }).sort({ createdAt: -1 });
    const totalDownloads = uploads.reduce((sum, m) => sum + (m.downloadCount || 0), 0);

    res.json({ user, uploads, totalDownloads });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route GET /api/users/dashboard  (protected)
const getDashboard = async (req, res) => {
  try {
    const userName = req.user.name;
    const uploads = await Material.find({ uploadedBy: userName }).sort({ createdAt: -1 });
    const downloads = await DownloadLog.find({ userName }).sort({ createdAt: -1 }).limit(20);
    const reviews = await Feedback.find({ userName }).sort({ createdAt: -1 }).limit(10);
    const totalUploads = uploads.length;
    const totalDownloads = uploads.reduce((sum, m) => sum + (m.downloadCount || 0), 0);
    const avgRating = reviews.length
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : null;

    res.json({ uploads, downloads, reviews, stats: { totalUploads, totalDownloads, avgRating } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route GET /api/users/downloads  (protected)
const getDownloadHistory = async (req, res) => {
  try {
    const logs = await DownloadLog.find({ userName: req.user.name }).sort({ createdAt: -1 });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route PATCH /api/users/profile  (protected)
const updateProfile = async (req, res) => {
  try {
    const { bio, avatarColor } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { bio, avatarColor },
      { new: true }
    ).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getProfile, getDashboard, getDownloadHistory, updateProfile };
