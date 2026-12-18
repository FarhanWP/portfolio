import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { uploadImage } from '../middleware/upload.js';

const router = express.Router();

router.post('/', requireAuth, uploadImage.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image file provided.' });
  }
  return res.status(201).json({
    url: `/uploads/${req.file.filename}`,
    filename: req.file.filename,
  });
});

router.post('/multiple', requireAuth, uploadImage.array('images', 8), (req, res) => {
  const files = req.files || [];
  if (files.length === 0) {
    return res.status(400).json({ error: 'No image files provided.' });
  }
  return res.status(201).json({
    urls: files.map((file) => `/uploads/${file.filename}`),
    files: files.map((file) => ({ url: `/uploads/${file.filename}`, filename: file.filename })),
  });
});

export default router;
