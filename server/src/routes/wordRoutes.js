import { Router } from 'express';
import { query, get, run } from '../database/db.js';
import { verifyToken, requireAdmin, optionalAuth } from '../middleware/auth.js';
import { clampInt, likeTerm, LIKE_ESCAPE, emptyToNull, str, isValidAudioUrl } from '../lib/helpers.js';

const router = Router();

const STATUSES = ['draft', 'review', 'verified'];
const AUDIO_TYPES = ['synthetic', 'recorded', 'none'];

const WORD_SELECT = `
  SELECT
    w.*,
    c.name as category_name,
    c.slug as category_slug,
    c.icon as category_icon,
    d.name as dialect_name,
    l.name as language_name,
    l.code as language_code
  FROM words w
  LEFT JOIN categories c ON w.category_id = c.id
  LEFT JOIN dialects d ON w.dialect_id = d.id
  LEFT JOIN languages l ON w.language_id = l.id
`;

// Pengunjung publik hanya boleh melihat kosakata terverifikasi. Admin melihat semuanya.
function visibility(req, alias = 'w') {
  return req.isAdmin ? { sql: '', params: [] } : { sql: ` AND ${alias}.verification_status = 'verified'`, params: [] };
}

// GET /api/words
router.get('/', optionalAuth, async (req, res) => {
  try {
    const { q, category, category_id, dialect_id, language_id, letter, popular, status, word_type, sort = 'az' } = req.query;

    let where = ' WHERE 1=1';
    const params = [];

    const vis = visibility(req);
    where += vis.sql;

    // Filter status hanya berlaku untuk admin
    if (req.isAdmin && status && status !== 'all' && STATUSES.includes(status)) {
      where += ' AND w.verification_status = ?';
      params.push(status);
    }
    if (language_id) { where += ' AND w.language_id = ?'; params.push(language_id); }
    if (q && q.trim()) {
      const t = likeTerm(q.trim());
      where += ` AND (w.local_word LIKE ?${LIKE_ESCAPE} OR w.indonesian_meaning LIKE ?${LIKE_ESCAPE} OR w.example_local LIKE ?${LIKE_ESCAPE})`;
      params.push(t, t, t);
    }
    if (category_id) { where += ' AND w.category_id = ?'; params.push(category_id); }
    else if (category) { where += ' AND c.slug = ?'; params.push(category); }
    if (dialect_id) { where += ' AND w.dialect_id = ?'; params.push(dialect_id); }
    if (letter && letter.trim()) {
      where += ` AND UPPER(w.local_word) LIKE ?${LIKE_ESCAPE}`;
      params.push(likeTerm(letter.trim().toUpperCase(), 'starts'));
    }
    if (popular === '1' || popular === 'true') where += ' AND w.is_popular = 1';
    if (word_type && word_type.trim()) {
      // Jenis kata bisa gabungan, mis. "Nomina / Waktu" -> cocok dengan filter "Nomina" maupun "Waktu".
      const wt = word_type.trim();
      where += ` AND (w.word_type = ? OR w.word_type LIKE ?${LIKE_ESCAPE} OR w.word_type LIKE ?${LIKE_ESCAPE})`;
      params.push(wt, likeTerm(`${wt} /`, 'starts'), likeTerm(`/ ${wt}`));
    }

    const fromJoin = `FROM words w LEFT JOIN categories c ON w.category_id = c.id`;
    const countRow = await get(`SELECT COUNT(*) as total ${fromJoin}${where}`, params);
    const total = countRow ? Number(countRow.total) : 0;

    const orderBy = {
      az: 'LOWER(w.local_word) ASC',
      za: 'LOWER(w.local_word) DESC',
      popular: 'w.is_popular DESC, LOWER(w.local_word) ASC',
      newest: 'w.id DESC'
    }[sort] || 'LOWER(w.local_word) ASC';

    const pageNum = clampInt(req.query.page, 1, 1, 100000);
    const limitNum = clampInt(req.query.limit, 12, 1, 100);
    const offset = (pageNum - 1) * limitNum;

    const words = await query(`${WORD_SELECT}${where} ORDER BY ${orderBy} LIMIT ${limitNum} OFFSET ${offset}`, params);

    return res.json({
      success: true,
      data: words,
      pagination: { page: pageNum, limit: limitNum, total, totalPages: Math.max(1, Math.ceil(total / limitNum)) }
    });
  } catch (error) {
    console.error('Error fetching words:', error);
    return res.status(500).json({ success: false, message: 'Gagal mengambil data kosakata.' });
  }
});

// GET /api/words/suggestions
router.get('/suggestions', optionalAuth, async (req, res) => {
  try {
    const q = (req.query.q || '').trim();
    if (!q) return res.json({ success: true, suggestions: [] });
    const limit = clampInt(req.query.limit, 8, 1, 20);
    const contains = likeTerm(q);
    const starts = likeTerm(q, 'starts');
    const rows = await query(
      `SELECT id, local_word, indonesian_meaning, word_type, pronunciation
       FROM words w
       WHERE (w.local_word LIKE ?${LIKE_ESCAPE} OR w.indonesian_meaning LIKE ?${LIKE_ESCAPE})${visibility(req).sql}
       ORDER BY CASE WHEN w.local_word LIKE ?${LIKE_ESCAPE} THEN 1 WHEN w.indonesian_meaning LIKE ?${LIKE_ESCAPE} THEN 2 ELSE 3 END, LOWER(w.local_word) ASC
       LIMIT ${limit}`,
      [contains, contains, starts, starts]
    );
    return res.json({ success: true, suggestions: rows });
  } catch (error) {
    console.error('Suggestions error:', error);
    return res.status(500).json({ success: false, suggestions: [] });
  }
});

// GET /api/words/word-of-the-day
router.get('/word-of-the-day', async (req, res) => {
  try {
    const now = new Date();
    const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    const countRow = await get("SELECT COUNT(*) as count FROM words WHERE verification_status = 'verified'");
    const total = countRow ? Number(countRow.count) : 0;
    if (total === 0) return res.json({ success: true, data: null });
    const offset = dayOfYear % total;
    const word = await get(`${WORD_SELECT} WHERE w.verification_status = 'verified' ORDER BY w.id ASC LIMIT 1 OFFSET ${offset}`);
    return res.json({ success: true, data: word || null });
  } catch (error) {
    console.error('Word of the day error:', error);
    return res.status(500).json({ success: false, message: 'Gagal mengambil Kata Hari Ini.' });
  }
});

// GET /api/words/popular
router.get('/popular', async (req, res) => {
  try {
    const limit = clampInt(req.query.limit, 8, 1, 50);
    const words = await query(
      `${WORD_SELECT} WHERE w.is_popular = 1 AND w.verification_status = 'verified' ORDER BY w.id ASC LIMIT ${limit}`
    );
    return res.json({ success: true, data: words });
  } catch (error) {
    console.error('Popular words error:', error);
    return res.status(500).json({ success: false, message: 'Gagal mengambil kosakata populer.' });
  }
});

// GET /api/words/:id
router.get('/:id(\\d+)', optionalAuth, async (req, res) => {
  try {
    const word = await get(
      `SELECT w.*, c.name as category_name, c.slug as category_slug, c.icon as category_icon,
              d.name as dialect_name, d.description as dialect_description,
              l.name as language_name, l.code as language_code
       FROM words w
       LEFT JOIN categories c ON w.category_id = c.id
       LEFT JOIN dialects d ON w.dialect_id = d.id
       LEFT JOIN languages l ON w.language_id = l.id
       WHERE w.id = ?${visibility(req).sql}`,
      [req.params.id]
    );
    if (!word) return res.status(404).json({ success: false, message: 'Kosakata tidak ditemukan.' });

    let relatedWords = [];
    if (word.category_id) {
      relatedWords = await query(
        `SELECT id, local_word, indonesian_meaning, word_type, audio_url, audio_type
         FROM words w WHERE w.category_id = ? AND w.id != ?${visibility(req).sql}
         ORDER BY LOWER(w.local_word) ASC LIMIT 4`,
        [word.category_id, word.id]
      );
    }
    return res.json({ success: true, data: { ...word, relatedWords } });
  } catch (error) {
    console.error('Word detail error:', error);
    return res.status(500).json({ success: false, message: 'Gagal mengambil detail kosakata.' });
  }
});

// Validasi bersama untuk create/update
async function validateWordPayload(w) {
  if (!w.local_word) return 'Kata bahasa daerah wajib diisi.';
  if (!w.indonesian_meaning) return 'Arti bahasa Indonesia wajib diisi.';
  if (!STATUSES.includes(w.verification_status)) return 'Status verifikasi tidak valid.';
  if (!AUDIO_TYPES.includes(w.audio_type)) return 'Tipe audio tidak valid.';
  if (!isValidAudioUrl(w.audio_url)) return 'URL audio tidak valid (gunakan hasil unggah atau tautan https).';
  const lang = await get('SELECT id FROM languages WHERE id = ?', [w.language_id]);
  if (!lang) return 'Bahasa daerah tidak ditemukan.';
  if (w.dialect_id) {
    const d = await get('SELECT id FROM dialects WHERE id = ? AND language_id = ?', [w.dialect_id, w.language_id]);
    if (!d) return 'Dialek tidak ditemukan pada bahasa yang dipilih.';
  }
  if (w.category_id) {
    const c = await get('SELECT id FROM categories WHERE id = ?', [w.category_id]);
    if (!c) return 'Kategori tidak ditemukan.';
  }
  return null;
}

function normalizeWord(body, base = {}) {
  const pick = (k, def) => (body[k] !== undefined ? body[k] : base[k] !== undefined ? base[k] : def);
  return {
    language_id: Number(pick('language_id', 1)) || 1,
    dialect_id: emptyToNull(pick('dialect_id', null)) !== null ? Number(pick('dialect_id', null)) : null,
    category_id: emptyToNull(pick('category_id', null)) !== null ? Number(pick('category_id', null)) : null,
    local_word: str(pick('local_word', ''), 200) || '',
    indonesian_meaning: str(pick('indonesian_meaning', ''), 2000) || '',
    word_type: str(pick('word_type', 'Nomina'), 100) || 'Nomina',
    pronunciation: emptyToNull(str(pick('pronunciation', null), 200)),
    audio_url: emptyToNull(str(pick('audio_url', null), 500)),
    audio_type: pick('audio_type', 'synthetic') || 'synthetic',
    example_local: emptyToNull(str(pick('example_local', null), 1000)),
    example_indonesian: emptyToNull(str(pick('example_indonesian', null), 1000)),
    source: str(pick('source', ''), 500) || 'Balai Bahasa Provinsi Lampung',
    verification_status: pick('verification_status', 'draft') || 'draft',
    is_popular: pick('is_popular', 0) ? 1 : 0
  };
}

// POST /api/words (admin)
router.post('/', verifyToken, requireAdmin, async (req, res) => {
  try {
    const w = normalizeWord(req.body || {});
    const err = await validateWordPayload(w);
    if (err) return res.status(400).json({ success: false, message: err });

    const result = await run(
      `INSERT INTO words (language_id, dialect_id, category_id, local_word, indonesian_meaning, word_type, pronunciation,
        audio_url, audio_type, example_local, example_indonesian, source, verification_status, is_popular)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [w.language_id, w.dialect_id, w.category_id, w.local_word, w.indonesian_meaning, w.word_type, w.pronunciation,
        w.audio_url, w.audio_type, w.example_local, w.example_indonesian, w.source, w.verification_status, w.is_popular]
    );
    const created = await get('SELECT * FROM words WHERE id = ?', [result.insertId]);
    return res.status(201).json({ success: true, message: 'Kosakata berhasil ditambahkan.', data: created });
  } catch (error) {
    console.error('Create word error:', error);
    return res.status(500).json({ success: false, message: 'Gagal menambahkan kosakata.' });
  }
});

// PUT /api/words/:id (admin) - field yang tidak dikirim tetap memakai nilai lama
router.put('/:id(\\d+)', verifyToken, requireAdmin, async (req, res) => {
  try {
    const existing = await get('SELECT * FROM words WHERE id = ?', [req.params.id]);
    if (!existing) return res.status(404).json({ success: false, message: 'Kosakata tidak ditemukan.' });

    const w = normalizeWord(req.body || {}, existing);
    const err = await validateWordPayload(w);
    if (err) return res.status(400).json({ success: false, message: err });

    await run(
      `UPDATE words SET language_id = ?, dialect_id = ?, category_id = ?, local_word = ?, indonesian_meaning = ?,
        word_type = ?, pronunciation = ?, audio_url = ?, audio_type = ?, example_local = ?, example_indonesian = ?,
        source = ?, verification_status = ?, is_popular = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [w.language_id, w.dialect_id, w.category_id, w.local_word, w.indonesian_meaning, w.word_type, w.pronunciation,
        w.audio_url, w.audio_type, w.example_local, w.example_indonesian, w.source, w.verification_status, w.is_popular, req.params.id]
    );
    const updated = await get('SELECT * FROM words WHERE id = ?', [req.params.id]);
    return res.json({ success: true, message: 'Kosakata berhasil diperbarui.', data: updated });
  } catch (error) {
    console.error('Update word error:', error);
    return res.status(500).json({ success: false, message: 'Gagal memperbarui kosakata.' });
  }
});

// DELETE /api/words/:id (admin)
router.delete('/:id(\\d+)', verifyToken, requireAdmin, async (req, res) => {
  try {
    const existing = await get('SELECT id, local_word FROM words WHERE id = ?', [req.params.id]);
    if (!existing) return res.status(404).json({ success: false, message: 'Kosakata tidak ditemukan.' });
    await run('DELETE FROM words WHERE id = ?', [req.params.id]);
    return res.json({ success: true, message: `Kosakata "${existing.local_word}" berhasil dihapus.` });
  } catch (error) {
    console.error('Delete word error:', error);
    return res.status(500).json({ success: false, message: 'Gagal menghapus kosakata.' });
  }
});

export default router;
