import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { get, run } from '../database/db.js';
import { verifyToken, loginRateLimit } from '../middleware/auth.js';
import { str } from '../lib/helpers.js';

const router = Router();

// Hash palsu agar waktu respons tetap mirip walau email tidak terdaftar
const DUMMY_HASH = bcrypt.hashSync('katanusa-dummy-password', 10);

// POST /api/auth/login
router.post('/login', loginRateLimit, async (req, res) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email dan password wajib diisi.' });
    }

    const user = await get('SELECT * FROM users WHERE email = ?', [email]);
    const ok = await bcrypt.compare(password, user ? user.password : DUMMY_HASH);
    if (!user || !ok) {
      req.registerLoginFailure();
      return res.status(401).json({ success: false, message: 'Email atau password salah.' });
    }
    req.clearLoginFailures();

    const token = jwt.sign({ id: user.id, role: user.role }, config.jwtSecret, { expiresIn: config.jwtExpiresIn });
    return res.json({
      success: true,
      message: 'Login berhasil.',
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ success: false, message: 'Terjadi kesalahan pada server saat proses login.' });
  }
});

// GET /api/auth/me
router.get('/me', verifyToken, (req, res) => res.json({ success: true, user: req.user }));

// PUT /api/auth/profile  { name }
router.put('/profile', verifyToken, async (req, res) => {
  try {
    const name = str(req.body?.name, 100);
    if (!name) return res.status(400).json({ success: false, message: 'Nama wajib diisi.' });
    await run('UPDATE users SET name = ? WHERE id = ?', [name, req.user.id]);
    const user = await get('SELECT id, name, email, role FROM users WHERE id = ?', [req.user.id]);
    return res.json({ success: true, message: 'Profil berhasil diperbarui.', user });
  } catch (error) {
    console.error('Profile error:', error);
    return res.status(500).json({ success: false, message: 'Gagal memperbarui profil.' });
  }
});

// PUT /api/auth/password  { current_password, new_password }
router.put('/password', verifyToken, async (req, res) => {
  try {
    const { current_password, new_password } = req.body || {};
    if (!current_password || !new_password) {
      return res.status(400).json({ success: false, message: 'Password lama dan baru wajib diisi.' });
    }
    if (String(new_password).length < 8) {
      return res.status(400).json({ success: false, message: 'Password baru minimal 8 karakter.' });
    }
    const user = await get('SELECT * FROM users WHERE id = ?', [req.user.id]);
    if (!(await bcrypt.compare(String(current_password), user.password))) {
      return res.status(400).json({ success: false, message: 'Password lama tidak sesuai.' });
    }
    await run('UPDATE users SET password = ? WHERE id = ?', [await bcrypt.hash(String(new_password), 10), req.user.id]);
    return res.json({ success: true, message: 'Password berhasil diubah.' });
  } catch (error) {
    console.error('Password error:', error);
    return res.status(500).json({ success: false, message: 'Gagal mengubah password.' });
  }
});

export default router;
