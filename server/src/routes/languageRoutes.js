import { Router } from 'express';
import { query, get, run } from '../database/db.js';
import { verifyToken, requireAdmin, optionalAuth } from '../middleware/auth.js';
import { str } from '../lib/helpers.js';

const router = Router();
const countCond = (req) => (req.isAdmin ? '' : " AND w.verification_status = 'verified'");

// GET /api/languages
router.get('/', optionalAuth, async (req, res) => {
  try {
    const languages = await query(
      `SELECT l.*, COUNT(w.id) as word_count
       FROM languages l LEFT JOIN words w ON l.id = w.language_id${countCond(req)}
       GROUP BY l.id ORDER BY l.is_active DESC, l.id ASC`
    );
    return res.json({ success: true, data: languages });
  } catch (error) {
    console.error('Languages fetch error:', error);
    return res.status(500).json({ success: false, message: 'Gagal mengambil data bahasa daerah.' });
  }
});

// GET /api/languages/dialects/all  (daftar datar, beserta nama bahasa)
router.get('/dialects/all', optionalAuth, async (req, res) => {
  try {
    const dialects = await query(
      `SELECT d.*, l.name as language_name, COUNT(w.id) as word_count
       FROM dialects d
       JOIN languages l ON d.language_id = l.id
       LEFT JOIN words w ON d.id = w.dialect_id${countCond(req)}
       GROUP BY d.id, l.name ORDER BY d.id ASC`
    );
    return res.json({ success: true, data: dialects });
  } catch (error) {
    console.error('Dialects all error:', error);
    return res.status(500).json({ success: false, message: 'Gagal mengambil data dialek.' });
  }
});

// GET /api/languages/:id/dialects
router.get('/:id(\\d+)/dialects', optionalAuth, async (req, res) => {
  try {
    const dialects = await query(
      `SELECT d.*, COUNT(w.id) as word_count
       FROM dialects d LEFT JOIN words w ON d.id = w.dialect_id${countCond(req)}
       WHERE d.language_id = ? GROUP BY d.id ORDER BY d.id ASC`,
      [req.params.id]
    );
    return res.json({ success: true, data: dialects });
  } catch (error) {
    console.error('Dialects fetch error:', error);
    return res.status(500).json({ success: false, message: 'Gagal mengambil data dialek.' });
  }
});

function cleanCode(code) {
  return String(code || '').toLowerCase().trim().replace(/[^a-z0-9_-]/g, '');
}

// POST /api/languages
router.post('/', verifyToken, requireAdmin, async (req, res) => {
  try {
    const name = str(req.body?.name, 100);
    const code = cleanCode(req.body?.code);
    if (!name || !code) return res.status(400).json({ success: false, message: 'Nama dan kode bahasa wajib diisi.' });
    if (await get('SELECT id FROM languages WHERE code = ?', [code])) {
      return res.status(400).json({ success: false, message: 'Kode bahasa sudah terdaftar.' });
    }
    const result = await run(
      'INSERT INTO languages (name, code, description, region, is_active) VALUES (?, ?, ?, ?, ?)',
      [name, code, str(req.body.description, 1000) || '', str(req.body.region, 200) || '', req.body.is_active ? 1 : 0]
    );
    const created = await get('SELECT * FROM languages WHERE id = ?', [result.insertId]);
    return res.status(201).json({ success: true, message: 'Bahasa daerah baru berhasil ditambahkan.', data: created });
  } catch (error) {
    console.error('Create language error:', error);
    return res.status(500).json({ success: false, message: 'Gagal menambahkan bahasa daerah.' });
  }
});

// PUT /api/languages/:id
router.put('/:id(\\d+)', verifyToken, requireAdmin, async (req, res) => {
  try {
    const existing = await get('SELECT * FROM languages WHERE id = ?', [req.params.id]);
    if (!existing) return res.status(404).json({ success: false, message: 'Bahasa tidak ditemukan.' });
    const name = str(req.body?.name, 100);
    const code = cleanCode(req.body?.code || existing.code);
    if (!name || !code) return res.status(400).json({ success: false, message: 'Nama dan kode bahasa wajib diisi.' });
    const dup = await get('SELECT id FROM languages WHERE code = ?', [code]);
    if (dup && String(dup.id) !== String(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Kode bahasa sudah terdaftar.' });
    }
    await run('UPDATE languages SET name = ?, code = ?, description = ?, region = ?, is_active = ? WHERE id = ?',
      [name, code, str(req.body.description, 1000) || '', str(req.body.region, 200) || '', req.body.is_active ? 1 : 0, req.params.id]);
    const updated = await get('SELECT * FROM languages WHERE id = ?', [req.params.id]);
    return res.json({ success: true, message: 'Bahasa daerah berhasil diperbarui.', data: updated });
  } catch (error) {
    console.error('Update language error:', error);
    return res.status(500).json({ success: false, message: 'Gagal memperbarui bahasa daerah.' });
  }
});

// DELETE /api/languages/:id  (ditolak jika masih punya kosakata, agar data tidak hilang tidak sengaja)
router.delete('/:id(\\d+)', verifyToken, requireAdmin, async (req, res) => {
  try {
    const existing = await get('SELECT id, name FROM languages WHERE id = ?', [req.params.id]);
    if (!existing) return res.status(404).json({ success: false, message: 'Bahasa tidak ditemukan.' });
    const used = await get('SELECT COUNT(*) as c FROM words WHERE language_id = ?', [req.params.id]);
    if (Number(used.c) > 0) {
      return res.status(409).json({
        success: false,
        message: `Bahasa "${existing.name}" masih memiliki ${used.c} kosakata. Pindahkan atau hapus kosakatanya terlebih dahulu.`
      });
    }
    await run('DELETE FROM languages WHERE id = ?', [req.params.id]);
    return res.json({ success: true, message: `Bahasa "${existing.name}" berhasil dihapus.` });
  } catch (error) {
    console.error('Delete language error:', error);
    return res.status(500).json({ success: false, message: 'Gagal menghapus bahasa daerah.' });
  }
});

// POST /api/languages/:id/dialects
router.post('/:id(\\d+)/dialects', verifyToken, requireAdmin, async (req, res) => {
  try {
    const lang = await get('SELECT id FROM languages WHERE id = ?', [req.params.id]);
    if (!lang) return res.status(404).json({ success: false, message: 'Bahasa tidak ditemukan.' });
    const name = str(req.body?.name, 150);
    if (!name) return res.status(400).json({ success: false, message: 'Nama dialek wajib diisi.' });
    const result = await run('INSERT INTO dialects (language_id, name, description) VALUES (?, ?, ?)',
      [req.params.id, name, str(req.body.description, 1000) || '']);
    const created = await get('SELECT * FROM dialects WHERE id = ?', [result.insertId]);
    return res.status(201).json({ success: true, message: 'Dialek berhasil ditambahkan.', data: created });
  } catch (error) {
    console.error('Create dialect error:', error);
    return res.status(500).json({ success: false, message: 'Gagal menambahkan dialek.' });
  }
});

// PUT /api/languages/dialects/:id
router.put('/dialects/:id(\\d+)', verifyToken, requireAdmin, async (req, res) => {
  try {
    const existing = await get('SELECT * FROM dialects WHERE id = ?', [req.params.id]);
    if (!existing) return res.status(404).json({ success: false, message: 'Dialek tidak ditemukan.' });
    const name = str(req.body?.name, 150);
    if (!name) return res.status(400).json({ success: false, message: 'Nama dialek wajib diisi.' });
    const languageId = req.body.language_id ? Number(req.body.language_id) : existing.language_id;
    if (!(await get('SELECT id FROM languages WHERE id = ?', [languageId]))) {
      return res.status(400).json({ success: false, message: 'Bahasa tidak ditemukan.' });
    }
    await run('UPDATE dialects SET language_id = ?, name = ?, description = ? WHERE id = ?',
      [languageId, name, str(req.body.description, 1000) || '', req.params.id]);
    const updated = await get('SELECT * FROM dialects WHERE id = ?', [req.params.id]);
    return res.json({ success: true, message: 'Dialek berhasil diperbarui.', data: updated });
  } catch (error) {
    console.error('Update dialect error:', error);
    return res.status(500).json({ success: false, message: 'Gagal memperbarui dialek.' });
  }
});

// DELETE /api/languages/dialects/:id  (kata yang memakai dialek ini otomatis menjadi tanpa dialek)
router.delete('/dialects/:id(\\d+)', verifyToken, requireAdmin, async (req, res) => {
  try {
    const existing = await get('SELECT id, name FROM dialects WHERE id = ?', [req.params.id]);
    if (!existing) return res.status(404).json({ success: false, message: 'Dialek tidak ditemukan.' });
    await run('UPDATE words SET dialect_id = NULL WHERE dialect_id = ?', [req.params.id]);
    await run('DELETE FROM dialects WHERE id = ?', [req.params.id]);
    return res.json({ success: true, message: `Dialek "${existing.name}" berhasil dihapus.` });
  } catch (error) {
    console.error('Delete dialect error:', error);
    return res.status(500).json({ success: false, message: 'Gagal menghapus dialek.' });
  }
});

export default router;
