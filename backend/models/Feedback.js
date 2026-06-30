const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema(
  {
    materialId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Material',
      required: true,
    },
    userName: {
      type: String,
      required: [true, 'User name is required'],
      trim: true,
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      default: '',
      maxlength: 1000,
    },
  },
  { timestamps: true }
);

// One review per user per material
feedbackSchema.index({ materialId: 1, userName: 1 }, { unique: true });

module.exports = mongoose.model('Feedback', feedbackSchema);
