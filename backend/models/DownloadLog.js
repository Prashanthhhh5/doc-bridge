const mongoose = require('mongoose');

const downloadLogSchema = new mongoose.Schema(
  {
    materialId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Material',
      required: true,
    },
    materialTitle: { type: String, default: '' },
    materialSubject: { type: String, default: '' },
    userName: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('DownloadLog', downloadLogSchema);
