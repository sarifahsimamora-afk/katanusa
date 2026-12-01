import { Router } from 'express';
import { query, get, run } from '../database/db.js';
import { verifyToken, requireAdmin, optionalAuth } from '../middleware/auth.js';
import { slugify, str } from '../lib/helpers.js';

const router = Router();

// GET /api/categories - jumlah kata hanya menghitung kosakata terverifikasi (admin: semua)
router.get('/', optionalAuth, async (req, res) => {
  try {
    const cond = req.isAdmin ? '' : " AND w.verification_status = 'verified'";
    const categories = await query(
      `SELECT c.*, COUNT(w.id) as word_count
       FROM categories c
       LEFT JOIN words w ON c.id = w.category_id${cond}
       GROUP BY c.id
       ORDER BY c.id ASC`
    );
    return res.json({ success: true, data: categories });
  } catch (error) {
    console.error('Category fetch error:', error);
    return res.status(500).json({ success: false, message: 'Gagal mengambil data kategori.' });
  }
});

async function validateCategory(body, ignoreId = null) {
  const name = str(body.name, 100);
  if (!name) return { error: 'Nama kategori wajib diisi.' };
  const slug = slugify(body.slug || name);
  if (!slug) return { error: 'Slug kategori tidak valid.' };
  const dup = await get('SELECT id FROM categories WHERE slug = ?', [slug]);
  if (dup && String(dup.id) !== String(ignoreId)) return { error: 'Kategori dengan slug ini sudah ada.' };
  return { value: { name, slug, icon: str(body.icon, 50) || 'Bookmark', description: str(body.description, 500) || '' } };
}

router.post('/', verifyToken, requireAdmin, async (req, res) => {
  try {
    const { error, value } = await validateCategory(req.body || {});
    if (error) return res.status(400).json({ success: false, message: error });
    const result = await run('INSERT INTO categories (name, slug, icon, description) VALUES (?, ?, ?, ?)',
      [value.name, value.slug, value.icon, value.description]);
    const created = await get('SELECT * FROM categories WHERE id = ?', [result.insertId]);
    return res.status(201).json({ success: true, message: 'Kategori berhasil dibuat.', data: created });
  } catch (error) {
    console.error('Create category error:', error);
    return res.status(500).json({ success: false, message: 'Gagal membuat kategori.' });
  }
});

router.put('/:id(\\d+)', verifyToken, requireAdmin, async (req, res) => {
  try {
    const existing = await get('SELECT id FROM categories WHERE id = ?', [req.params.id]);
    if (!existing) return res.status(404).json({ success: false, message: 'Kategori tidak ditemukan.' });
    const { error, value } = await validateCategory(req.body || {}, req.params.id);
    if (error) return res.status(400).json({ success: false, message: error });
    await run('UPDATE categories SET name = ?, slug = ?, icon = ?, description = ? WHERE id = ?',
      [value.name, value.slug, value.icon, value.description, req.params.id]);
    const updated = await get('SELECT * FROM categories WHERE id = ?', [req.params.id]);
    return res.json({ success: true, message: 'Kategori berhasil diperbarui.', data: updated });
  } catch (error) {
    console.error('Update category error:', error);
    return res.status(500).json({ success: false, message: 'Gagal memperbarui kategori.' });
  }
});

router.delete('/:id(\\d+)', verifyToken, requireAdmin, async (req, res) => {
  try {
    const existing = await get('SELECT id, name FROM categories WHERE id = ?', [req.params.id]);
    if (!existing) return res.status(404).json({ success: false, message: 'Kategori tidak ditemukan.' });
    await run('UPDATE words SET category_id = NULL WHERE category_id = ?', [req.params.id]);
    await run('DELETE FROM categories WHERE id = ?', [req.params.id]);
    return res.json({ success: true, message: `Kategori "${existing.name}" berhasil dihapus.` });
  } catch (error) {
    console.error('Delete category error:', error);
    return res.status(500).json({ success: false, message: 'Gagal menghapus kategori.' });
  }
});

export default router;
