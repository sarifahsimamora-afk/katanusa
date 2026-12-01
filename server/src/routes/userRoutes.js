import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { query, get, run } from '../database/db.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';
import { str } from '../lib/helpers.js';

const router = Router();
const ROLES = ['admin', 'superadmin'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.use(verifyToken, requireAdmin);

// GET /api/users  (password tidak pernah dikirim)
router.get('/', async (req, res) => {
  try {
    const users = await query('SELECT id, name, email, role, created_at FROM users ORDER BY id ASC');
    return res.json({ success: true, data: users });
  } catch (error) {
    console.error('Users list error:', error);
    return res.status(500).json({ success: false, message: 'Gagal mengambil data pengguna.' });
  }
});

router.post('/', async (req, res) => {
  try {
    const name = str(req.body?.name, 100);
    const email = str(req.body?.email, 200)?.toLowerCase();
    const role = req.body?.role || 'admin';
    const password = String(req.body?.password || '');
    if (!name) return res.status(400).json({ success: false, message: 'Nama wajib diisi.' });
    if (!email || !EMAIL_RE.test(email)) return res.status(400).json({ success: false, message: 'Email tidak valid.' });
    if (!ROLES.includes(role)) return res.status(400).json({ success: false, message: 'Peran tidak valid.' });
    if (password.length < 8) return res.status(400).json({ success: false, message: 'Password minimal 8 karakter.' });
    if (await get('SELECT id FROM users WHERE email = ?', [email])) {
      return res.status(400).json({ success: false, message: 'Email sudah terdaftar.' });
    }
    const result = await run('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, await bcrypt.hash(password, 10), role]);
    const created = await get('SELECT id, name, email, role, created_at FROM users WHERE id = ?', [result.insertId]);
    return res.status(201).json({ success: true, message: 'Pengguna berhasil ditambahkan.', data: created });
  } catch (error) {
    console.error('Create user error:', error);
    return res.status(500).json({ success: false, message: 'Gagal menambahkan pengguna.' });
  }
});

// PUT /api/users/:id  (password opsional; kosong = tidak diubah)
router.put('/:id(\\d+)', async (req, res) => {
  try {
    const existing = await get('SELECT * FROM users WHERE id = ?', [req.params.id]);
    if (!existing) return res.status(404).json({ success: false, message: 'Pengguna tidak ditemukan.' });
    const name = str(req.body?.name, 100);
    const email = str(req.body?.email, 200)?.toLowerCase();
    const role = req.body?.role || existing.role;
    if (!name) return res.status(400).json({ success: false, message: 'Nama wajib diisi.' });
    if (!email || !EMAIL_RE.test(email)) return res.status(400).json({ success: false, message: 'Email tidak valid.' });
    if (!ROLES.includes(role)) return res.status(400).json({ success: false, message: 'Peran tidak valid.' });
    const dup = await get('SELECT id FROM users WHERE email = ?', [email]);
    if (dup && String(dup.id) !== String(existing.id)) return res.status(400).json({ success: false, message: 'Email sudah terdaftar.' });

    let hash = existing.password;
    if (req.body?.password) {
      if (String(req.body.password).length < 8) return res.status(400).json({ success: false, message: 'Password minimal 8 karakter.' });
      hash = await bcrypt.hash(String(req.body.password), 10);
    }
    await run('UPDATE users SET name = ?, email = ?, role = ?, password = ? WHERE id = ?', [name, email, role, hash, existing.id]);
    const updated = await get('SELECT id, name, email, role, created_at FROM users WHERE id = ?', [existing.id]);
    return res.json({ success: true, message: 'Pengguna berhasil diperbarui.', data: updated });
  } catch (error) {
    console.error('Update user error:', error);
    return res.status(500).json({ success: false, message: 'Gagal memperbarui pengguna.' });
  }
});

router.delete('/:id(\\d+)', async (req, res) => {
  try {
    const existing = await get('SELECT id, name FROM users WHERE id = ?', [req.params.id]);
    if (!existing) return res.status(404).json({ success: false, message: 'Pengguna tidak ditemukan.' });
    if (String(existing.id) === String(req.user.id)) {
      return res.status(400).json({ success: false, message: 'Anda tidak dapat menghapus akun yang sedang dipakai.' });
    }
    await run('DELETE FROM users WHERE id = ?', [existing.id]);
    return res.json({ success: true, message: `Pengguna "${existing.name}" berhasil dihapus.` });
  } catch (error) {
    console.error('Delete user error:', error);
    return res.status(500).json({ success: false, message: 'Gagal menghapus pengguna.' });
  }
});

export default router;
