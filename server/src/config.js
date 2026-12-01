import dotenv from 'dotenv';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const nodeEnv = process.env.NODE_ENV || 'development';
const isProduction = nodeEnv === 'production';

// Secret lama yang pernah tertanam di source code. Dianggap TIDAK AMAN.
const KNOWN_INSECURE = new Set([
  '',
  'katanusa_super_secret_cultural_jwt_key_2026',
  'changeme',
  'secret'
]);

function resolveJwtSecret() {
  const fromEnv = (process.env.JWT_SECRET || '').trim();
  if (!KNOWN_INSECURE.has(fromEnv) && fromEnv.length >= 24) return fromEnv;

  if (isProduction) {
    console.error('❌ JWT_SECRET belum diatur dengan aman. Isi JWT_SECRET (minimal 24 karakter, acak) di environment produksi.');
    process.exit(1);
  }

  // Development: buat secret acak sekali, simpan di file lokal (tidak di-commit).
  const dataDir = path.resolve(__dirname, '../data');
  const file = path.join(dataDir, '.jwt_secret');
  try {
    if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8').trim();
    fs.mkdirSync(dataDir, { recursive: true });
    const secret = crypto.randomBytes(48).toString('hex');
    fs.writeFileSync(file, secret, { mode: 0o600 });
    console.warn('⚠️  JWT_SECRET belum diatur. Dibuat secret acak untuk development di server/data/.jwt_secret');
    return secret;
  } catch {
    return crypto.randomBytes(48).toString('hex'); // sementara (token hilang saat restart)
  }
}

export const config = {
  port: process.env.PORT || 5000,
  jwtSecret: resolveJwtSecret(),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  nodeEnv,
  isProduction,
  corsOrigins: (process.env.CORS_ORIGINS || 'http://localhost:5173')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
};
