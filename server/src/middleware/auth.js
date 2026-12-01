import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { get } from '../database/db.js';

async function userFromRequest(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.split(' ')[1];
  const decoded = jwt.verify(token, config.jwtSecret);
  return get('SELECT id, name, email, role FROM users WHERE id = ?', [decoded.id]);
}

export const isAdminRole = (user) => !!user && (user.role === 'admin' || user.role === 'superadmin');

// Wajib login
export async function verifyToken(req, res, next) {
  try {
    if (!req.headers.authorization) {
      return res.status(401).json({ success: false, message: 'Akses ditolak. Token autentikasi tidak ditemukan.' });
    }
    const user = await userFromRequest(req);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Pengguna tidak ditemukan atau sesi sudah tidak valid.' });
    }
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ success: false, message: 'Sesi tidak valid atau telah kedaluwarsa. Silakan masuk kembali.' });
  }
}

// Login opsional: endpoint publik yang menampilkan data lebih lengkap untuk admin.
// Token yang rusak/kedaluwarsa diperlakukan sebagai pengunjung biasa.
export async function optionalAuth(req, res, next) {
  try {
    req.user = (await userFromRequest(req)) || null;
  } catch {
    req.user = null;
  }
  req.isAdmin = isAdminRole(req.user);
  next();
}

export function requireAdmin(req, res, next) {
  if (isAdminRole(req.user)) return next();
  return res.status(403).json({
    success: false,
    message: 'Hanya administrator yang memiliki hak akses untuk tindakan ini.'
  });
}

// Pembatas percobaan login sederhana (in-memory) untuk mencegah brute force.
const attempts = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 10;

export function loginRateLimit(req, res, next) {
  const key = `${req.ip}|${String(req.body?.email || '').toLowerCase()}`;
  const now = Date.now();
  const rec = attempts.get(key);
  if (rec && now - rec.first < WINDOW_MS && rec.count >= MAX_ATTEMPTS) {
    const wait = Math.ceil((WINDOW_MS - (now - rec.first)) / 60000);
    return res.status(429).json({
      success: false,
      message: `Terlalu banyak percobaan masuk. Coba lagi dalam ${wait} menit.`
    });
  }
  req.registerLoginFailure = () => {
    const r = attempts.get(key);
    if (!r || now - r.first >= WINDOW_MS) attempts.set(key, { first: now, count: 1 });
    else r.count += 1;
  };
  req.clearLoginFailures = () => attempts.delete(key);
  next();
}
