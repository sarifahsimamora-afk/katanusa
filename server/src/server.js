import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { config } from './config.js';
import { runMigrationsAndSeed } from './database/init.js';

import authRoutes from './routes/authRoutes.js';
import wordRoutes from './routes/wordRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import languageRoutes from './routes/languageRoutes.js';
import quizRoutes from './routes/quizRoutes.js';
import cultureRoutes from './routes/cultureRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import userRoutes from './routes/userRoutes.js';
import statsRoutes from './routes/statsRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.disable('x-powered-by');

// Header keamanan dasar
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(
  cors({
    origin(origin, cb) {
      // Tanpa Origin (curl, server-to-server, same-origin) diizinkan; selain itu harus ada di daftar.
      if (!origin || config.corsOrigins.includes(origin)) return cb(null, true);
      return cb(null, false);
    }
  })
);
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// File audio yang diunggah admin
app.use('/uploads', express.static(path.resolve(__dirname, '../uploads'), { index: false, dotfiles: 'deny' }));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', app: 'KataNusa API', version: '1.1.0', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/words', wordRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/languages', languageRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/culture', cultureRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/users', userRoutes);
app.use('/api/stats', statsRoutes);

app.use('/api/*', (req, res) => {
  res.status(404).json({ success: false, message: `Endpoint API '${req.originalUrl}' tidak ditemukan.` });
});

// Error handler: detail internal hanya di development
app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, message: 'Format JSON tidak valid.' });
  }
  if (err?.name === 'MulterError') {
    return res.status(400).json({ success: false, message: err.code === 'LIMIT_FILE_SIZE' ? 'Ukuran file maksimal 10 MB.' : err.message });
  }
  console.error('Unhandled server error:', err);
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    message: status >= 500 && config.isProduction ? 'Terjadi kesalahan internal pada server.' : err.message || 'Terjadi kesalahan internal pada server.'
  });
});

async function startServer() {
  try {
    await runMigrationsAndSeed();
    app.listen(config.port, () => {
      console.log(`🌿 KataNusa Server running on http://localhost:${config.port}`);
      console.log(`📖 Health: http://localhost:${config.port}/api/health`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
