const Material = require('../models/Material');
const DownloadLog = require('../models/DownloadLog');
const fs = require('fs');
const path = require('path');
const { normalizeUserName } = require('../utils/userUtils');

// @desc    Upload a new material
// @route   POST /api/materials
const uploadMaterial = async (req, res) => {
  try {
    const { title, subject, description, uploadedBy, tags } = req.body;
    if (!req.file) return res.status(400).json({ message: 'Please upload a file' });

    const parsedTags = tags
      ? tags.split(',').map((t) => t.trim()).filter(Boolean)
      : [];

    const material = new Material({
      title, subject, description, uploadedBy,
      file: req.file.filename,
      originalFileName: req.file.originalname,
      tags: parsedTags,
    });

    const saved = await material.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Download a material file
// @route   GET /api/materials/:id/download
const downloadMaterial = async (req, res) => {
  try {
    const material = await Material.findById(req.params.id);
    if (!material) return res.status(404).json({ message: 'Material not found' });

    const filePath = path.join(__dirname, '..', 'uploads', material.file);
    if (!fs.existsSync(filePath)) return res.status(404).json({ message: 'File not found on server' });

    // Increment download count
    await Material.findByIdAndUpdate(req.params.id, { $inc: { downloadCount: 1 } });

    // Log download if user is known
    const userName = req.headers['x-user-name'] || req.query.user;
    if (userName) {
      await DownloadLog.create({
        materialId: material._id,
        materialTitle: material.title,
        materialSubject: material.subject,
        userName,
      }).catch(() => {}); // non-blocking
    }

    const fallbackName = `${material.title || 'material'}${path.extname(material.file)}`;
    const downloadName = material.originalFileName || fallbackName;

    res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(downloadName)}"`);
    res.setHeader('Content-Type', 'application/octet-stream');

    const fileStream = fs.createReadStream(filePath);
    fileStream.on('error', () => {
      if (!res.headersSent) res.status(500).json({ message: 'Unable to download file' });
    });
    return fileStream.pipe(res);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Get all materials (with optional search/filter)
// @route   GET /api/materials?search=&subject=&sort=
const getMaterials = async (req, res) => {
  try {
    const { search, subject, sort } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { uploadedBy: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } },
      ];
    }
    if (subject) query.subject = { $regex: subject, $options: 'i' };

    let sortObj = { createdAt: -1 };
    if (sort === 'downloads') sortObj = { downloadCount: -1 };
    if (sort === 'oldest') sortObj = { createdAt: 1 };

    const materials = await Material.find(query).sort(sortObj);
    res.status(200).json(materials);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Get single material
// @route   GET /api/materials/:id
const getMaterialById = async (req, res) => {
  try {
    const material = await Material.findById(req.params.id);
    if (!material) return res.status(404).json({ message: 'Material not found' });
    res.status(200).json(material);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc    Delete a material
// @route   DELETE /api/materials/:id
const deleteMaterial = async (req, res) => {
  try {
    const material = await Material.findById(req.params.id);
    if (!material) return res.status(404).json({ message: 'Material not found' });

    const requester = req.header('x-user-name');
    if (!requester) return res.status(401).json({ message: 'Please sign in to delete materials' });

    if (normalizeUserName(requester) !== normalizeUserName(material.uploadedBy)) {
      return res.status(403).json({ message: 'Only the uploader can delete this material' });
    }

    const filePath = path.join(__dirname, '..', 'uploads', material.file);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await material.deleteOne();
    res.status(200).json({ message: 'Material deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { uploadMaterial, getMaterials, getMaterialById, downloadMaterial, deleteMaterial };
