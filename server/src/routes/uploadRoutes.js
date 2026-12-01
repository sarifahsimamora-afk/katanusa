import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { verifyToken, requireAdmin } from '../middleware/auth.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const router = Router();

const uploadDir = path.resolve(__dirname, '../../uploads/audio');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const ALLOWED_EXTS = ['.mp3', '.wav', '.ogg', '.m4a', '.webm'];

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const cleanName = path.basename(file.originalname, ext).replace(/[^a-z0-9_-]/gi, '_').slice(0, 60) || 'audio';
    cb(null, `${cleanName}-${Date.now()}-${Math.round(Math.random() * 1e4)}${ext}`);
  }
});

// Ekstensi WAJIB di daftar putih (mimetype bisa dipalsukan oleh klien)
const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (ALLOWED_EXTS.includes(ext) && file.mimetype.startsWith('audio/') || (ALLOWED_EXTS.includes(ext) && file.mimetype === 'video/webm')) {
    return cb(null, true);
  }
  cb(new Error('Hanya file audio (.mp3, .wav, .ogg, .m4a, .webm) yang diizinkan.'), false);
};

const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 }, fileFilter });

// POST /api/upload/audio (admin)
router.post('/audio', verifyToken, requireAdmin, (req, res, next) => {
  upload.single('audio')(req, res, (err) => {
    if (err) {
      return res.status(400).json({ success: false, message: err.code === 'LIMIT_FILE_SIZE' ? 'Ukuran file maksimal 10 MB.' : err.message });
    }
    if (!req.file) return res.status(400).json({ success: false, message: 'File audio tidak ditemukan dalam permintaan.' });
    return res.json({
      success: true,
      message: 'Audio berhasil diunggah.',
      url: `/uploads/audio/${req.file.filename}`,
      filename: req.file.filename,
      size: req.file.size
    });
  });
});

export default router;
