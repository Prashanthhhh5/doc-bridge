const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const {
  uploadMaterial,
  getMaterials,
  getMaterialById,
  downloadMaterial,
  deleteMaterial,
} = require('../controllers/materialController');

// Multer storage configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    // Generate unique filename: fieldname-timestamp-originalExtension
    cb(
      null,
      file.fieldname + '-' + Date.now() + path.extname(file.originalname)
    );
  },
});

// File filter (optional, but good for security)
const fileFilter = (req, file, cb) => {
  const allowedFileTypes = /jpeg|jpg|png|pdf|doc|docx|ppt|pptx/;
  const extname = allowedFileTypes.test(
    path.extname(file.originalname).toLowerCase()
  );
  // Relaxing mimetype check for PPTX as it can be complex (application/vnd.openxmlformats-officedocument.presentationml.presentation)
  // We'll just rely on the extension check, which is usually sufficient for non-executable files.
  // Or we can add it to the regex, but simpler to just use extname for this case study.
  
  if (extname) {
    return cb(null, true);
  } else {
    cb(new Error('Images, PDFs, Docs, and PPTs only!'));
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 10000000 }, // 10MB limit
  fileFilter: fileFilter,
});

// Routes
router.route('/').get(getMaterials).post(upload.single('file'), uploadMaterial);

router.route('/:id/download').get(downloadMaterial);
router.route('/:id').get(getMaterialById).delete(deleteMaterial);

module.exports = router;
