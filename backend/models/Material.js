const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    subject: {
      type: String,
      required: [true, 'Subject is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    uploadedBy: {
      type: String,
      required: [true, 'Uploader name is required'],
    },
    file: {
      type: String,
      required: [true, 'File path is required'],
    },
    originalFileName: {
      type: String,
      trim: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    downloadCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Material', materialSchema);
