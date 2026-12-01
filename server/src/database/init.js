import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { initDatabase, query, get, run, getActiveDriver } from './db.js';
import {
  seedLanguages,
  seedDialects,
  seedCategories,
  seedWords,
  seedCultureArticles,
  defaultAdmin
} from './seedData.js';

export async function runMigrationsAndSeed() {
  await initDatabase();

  console.log(`[Database] Initializing tables on ${getActiveDriver()}...`);

  // Seed admin awal HANYA jika belum ada pengguna sama sekali.
  const userCount = await get('SELECT COUNT(*) as c FROM users');
  if (!userCount || Number(userCount.c) === 0) {
    const isProd = process.env.NODE_ENV === 'production';
    let plain = process.env.ADMIN_PASSWORD || (isProd ? crypto.randomBytes(9).toString('base64url') : defaultAdmin.password_plain);
    const email = (process.env.ADMIN_EMAIL || defaultAdmin.email).toLowerCase();
    console.log('[Seed] Membuat akun admin awal:', email);
    if (!process.env.ADMIN_PASSWORD) {
      console.warn(isProd
        ? `[Seed] ADMIN_PASSWORD tidak diatur. Password sementara dibuat: ${plain}  (SEGERA ganti setelah login)`
        : '[Seed] Memakai password demo bawaan (development). Isi ADMIN_PASSWORD di .env untuk menggantinya.');
    }
    await run(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [process.env.ADMIN_NAME || defaultAdmin.name, email, await bcrypt.hash(plain, 10), defaultAdmin.role]
    );
  } else {
    // Peringatkan bila password demo bawaan masih dipakai
    const admins = await query('SELECT email, password FROM users');
    for (const u of admins) {
      if (await bcrypt.compare('admin123', u.password)) {
        console.warn(`⚠️  Akun ${u.email} masih memakai password demo "admin123". Ganti lewat Panel Admin > Pengaturan.`);
      }
    }
  }

  // Check languages
  const existingLang = await get('SELECT id FROM languages WHERE code = ?', ['lampung']);
  if (!existingLang) {
    console.log('[Seed] Seeding languages...');
    for (const lang of seedLanguages) {
      await run(
        'INSERT INTO languages (name, code, description, region, is_active) VALUES (?, ?, ?, ?, ?)',
        [lang.name, lang.code, lang.description, lang.region, lang.is_active]
      );
    }
  }

  // Get Lampung language id
  const lampung = await get('SELECT id FROM languages WHERE code = ?', ['lampung']);
  const lampungId = lampung ? lampung.id : 1;

  // Check dialects
  const existingDialects = await query('SELECT id FROM dialects WHERE language_id = ?', [lampungId]);
  if (existingDialects.length === 0) {
    console.log('[Seed] Seeding dialects...');
    for (const d of seedDialects) {
      await run(
        'INSERT INTO dialects (language_id, name, description) VALUES (?, ?, ?)',
        [lampungId, d.name, d.description]
      );
    }
  }

  // Check categories
  const existingCategories = await query('SELECT id FROM categories');
  if (existingCategories.length === 0) {
    console.log('[Seed] Seeding categories...');
    for (const c of seedCategories) {
      await run(
        'INSERT INTO categories (name, slug, icon, description) VALUES (?, ?, ?, ?)',
        [c.name, c.slug, c.icon, c.description]
      );
    }
  }

  // Map category and dialect lookups
  const allCategories = await query('SELECT id, slug FROM categories');
  const catMap = {};
  for (const c of allCategories) {
    catMap[c.slug] = c.id;
  }

  const allDialects = await query('SELECT id, name FROM dialects WHERE language_id = ?', [lampungId]);
  const dialectMap = {};
  for (const d of allDialects) {
    dialectMap[d.name] = d.id;
  }

  // Check words
  const existingWords = await query('SELECT id FROM words WHERE language_id = ?', [lampungId]);
  if (existingWords.length === 0) {
    console.log('[Seed] Seeding words...');
    for (const w of seedWords) {
      const catId = catMap[w.category_slug] || null;
      const dialectId = dialectMap[w.dialect_name] || null;

      await run(
        `INSERT INTO words (
          language_id, dialect_id, category_id, local_word, indonesian_meaning,
          word_type, pronunciation, audio_url, audio_type, example_local,
          example_indonesian, source, verification_status, is_popular
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          lampungId,
          dialectId,
          catId,
          w.local_word,
          w.indonesian_meaning,
          w.word_type,
          w.pronunciation,
          w.audio_url || null,
          w.audio_type || 'synthetic',
          w.example_local,
          w.example_indonesian,
          w.source,
          w.verification_status,
          w.is_popular
        ]
      );
    }
  }

  // Check culture articles
  const existingArticles = await query('SELECT id FROM culture_articles WHERE language_id = ?', [lampungId]);
  if (existingArticles.length === 0) {
    console.log('[Seed] Seeding culture articles...');
    for (const a of seedCultureArticles) {
      await run(
        `INSERT INTO culture_articles (language_id, title, slug, category, summary, content, reference)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [lampungId, a.title, a.slug, a.category, a.summary, a.content, a.reference]
      );
    }
  }

  // Koreksi data lama: artikel menyebut 19 huruf induk padahal daftarnya 20 (Ka s.d. Gha).
  await run(
    `UPDATE culture_articles
     SET content = REPLACE(content, 'Kelabai Surat (19 Huruf Induk)', 'Kelabai Surat (20 Huruf Induk)'),
         summary = REPLACE(summary, '19 Kelabai Surat', '20 Kelabai Surat')
     WHERE slug = 'aksara-lampung-had-lampung-kaganga'`
  );

  console.log('✅ Database initialization and seeding completed successfully!');
}
