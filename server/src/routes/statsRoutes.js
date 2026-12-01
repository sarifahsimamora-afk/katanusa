import { Router } from 'express';
import { get } from '../database/db.js';

const router = Router();

// GET /api/stats - statistik publik (angka asli dari database; hanya kosakata terverifikasi)
router.get('/', async (req, res) => {
  try {
    const [words, languages, dialects, users, categories] = await Promise.all([
      get("SELECT COUNT(*) as c FROM words WHERE verification_status = 'verified'"),
      get('SELECT COUNT(*) as c FROM languages WHERE is_active = 1'),
      get('SELECT COUNT(*) as c FROM dialects'),
      get('SELECT COUNT(*) as c FROM users'),
      get('SELECT COUNT(*) as c FROM categories')
    ]);
    return res.json({
      success: true,
      stats: {
        words: Number(words.c),
        languages: Number(languages.c),
        dialects: Number(dialects.c),
        users: Number(users.c),
        categories: Number(categories.c)
      }
    });
  } catch (error) {
    console.error('Public stats error:', error);
    return res.status(500).json({ success: false, message: 'Gagal mengambil statistik.' });
  }
});

export default router;
