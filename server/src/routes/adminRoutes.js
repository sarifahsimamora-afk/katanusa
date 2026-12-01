import { Router } from 'express';
import { query, get } from '../database/db.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';

const router = Router();
router.use(verifyToken, requireAdmin);

const count = async (sql, params = []) => Number((await get(sql, params)).count);

// Tanggal dari SQLite ("YYYY-MM-DD HH:MM:SS", UTC) atau Date (MySQL)
function toDate(v) {
  if (v instanceof Date) return v;
  return new Date(String(v).includes('T') ? v : `${String(v).replace(' ', 'T')}Z`);
}

// GET /api/admin/stats - semua angka dihitung dari database
router.get('/stats', async (req, res) => {
  try {
    const [totalWords, totalCategories, totalLanguages, totalDialects, totalUsers, totalArticles, popularWords] = await Promise.all([
      count('SELECT COUNT(*) as count FROM words'),
      count('SELECT COUNT(*) as count FROM categories'),
      count('SELECT COUNT(*) as count FROM languages'),
      count('SELECT COUNT(*) as count FROM dialects'),
      count('SELECT COUNT(*) as count FROM users'),
      count('SELECT COUNT(*) as count FROM culture_articles'),
      count('SELECT COUNT(*) as count FROM words WHERE is_popular = 1')
    ]);

    const statusRows = await query('SELECT verification_status, COUNT(*) as count FROM words GROUP BY verification_status');
    const statusCounts = { verified: 0, review: 0, draft: 0 };
    statusRows.forEach((s) => { statusCounts[s.verification_status] = Number(s.count); });

    const audioCounts = {
      recorded: await count("SELECT COUNT(*) as count FROM words WHERE audio_type = 'recorded'"),
      synthetic: await count("SELECT COUNT(*) as count FROM words WHERE audio_type = 'synthetic'"),
      none: await count("SELECT COUNT(*) as count FROM words WHERE audio_type = 'none' OR audio_type IS NULL")
    };

    // Pertumbuhan kumulatif 6 bulan terakhir (berdasarkan tanggal input kosakata)
    const created = await query('SELECT created_at FROM words');
    const now = new Date();
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push({ key: `${d.getFullYear()}-${d.getMonth()}`, label: d.toLocaleString('id-ID', { month: 'short' }), end: new Date(d.getFullYear(), d.getMonth() + 1, 1), added: 0, total: 0 });
    }
    created.forEach((r) => {
      const dt = toDate(r.created_at);
      months.forEach((m) => { if (dt < m.end) m.total += 1; });
      const m = months.find((x) => x.key === `${dt.getFullYear()}-${dt.getMonth()}`);
      if (m) m.added += 1;
    });
    const growth = months.map(({ label, added, total }) => ({ label, added, total }));

    const byCategory = await query(
      `SELECT COALESCE(c.name, 'Tanpa kategori') as name, COUNT(w.id) as count
       FROM words w LEFT JOIN categories c ON w.category_id = c.id GROUP BY c.name ORDER BY count DESC`
    );
    const byDialect = await query(
      `SELECT COALESCE(d.name, 'Tanpa dialek') as name, COUNT(w.id) as count
       FROM words w LEFT JOIN dialects d ON w.dialect_id = d.id GROUP BY d.name ORDER BY count DESC`
    );

    // Aktivitas terbaru = kosakata yang terakhir ditambah/diubah
    const recentActivity = await query(
      `SELECT w.id, w.local_word, w.indonesian_meaning, w.verification_status, w.created_at, w.updated_at,
              c.name as category_name, d.name as dialect_name
       FROM words w LEFT JOIN categories c ON w.category_id = c.id LEFT JOIN dialects d ON w.dialect_id = d.id
       ORDER BY w.updated_at DESC, w.id DESC LIMIT 8`
    );

    return res.json({
      success: true,
      stats: {
        totalWords, totalCategories, totalLanguages, totalDialects, totalUsers, totalArticles, popularWords,
        statusCounts, audioCounts, growth,
        byCategory: byCategory.map((r) => ({ name: r.name, count: Number(r.count) })),
        byDialect: byDialect.map((r) => ({ name: r.name, count: Number(r.count) }))
      },
      recentWords: recentActivity
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    return res.status(500).json({ success: false, message: 'Gagal mengambil statistik dashboard admin.' });
  }
});

export default router;
