import Database from 'better-sqlite3';
import mysql from 'mysql2/promise';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let sqliteDb = null;
let mysqlPool = null;
let activeDriver = 'sqlite'; // 'mysql' | 'sqlite'

export async function initDatabase() {
  const dbType = process.env.DB_TYPE || 'sqlite';
  
  if (dbType === 'mysql') {
    try {
      mysqlPool = mysql.createPool({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'katanusa_db',
        port: Number(process.env.DB_PORT) || 3306,
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0
      });
      // Test connection
      await mysqlPool.query('SELECT 1');
      activeDriver = 'mysql';
      console.log('✅ Connected to MySQL database:', process.env.DB_NAME || 'katanusa_db');
      return;
    } catch (err) {
      console.warn('⚠️ Could not connect to MySQL (' + err.message + '). Falling back to embedded SQLite.');
    }
  }

  // Fallback or explicit SQLite
  const dataDir = path.resolve(__dirname, '../../data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const dbPath = path.join(dataDir, 'katanusa.sqlite');
  sqliteDb = new Database(dbPath);
  sqliteDb.pragma('journal_mode = WAL');
  sqliteDb.pragma('foreign_keys = ON');
  activeDriver = 'sqlite';
  console.log('✅ Connected to SQLite database:', dbPath);

  // Initialize SQLite schema
  createSqliteTables();
}

function createSqliteTables() {
  sqliteDb.exec(`
    CREATE TABLE IF NOT EXISTS languages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      code TEXT NOT NULL UNIQUE,
      description TEXT,
      region TEXT,
      is_active INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS dialects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      language_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (language_id) REFERENCES languages(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      icon TEXT DEFAULT 'Bookmark',
      description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS words (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      language_id INTEGER NOT NULL,
      dialect_id INTEGER,
      category_id INTEGER,
      local_word TEXT NOT NULL,
      indonesian_meaning TEXT NOT NULL,
      word_type TEXT DEFAULT 'Nomina',
      pronunciation TEXT,
      audio_url TEXT,
      audio_type TEXT DEFAULT 'synthetic',
      example_local TEXT,
      example_indonesian TEXT,
      source TEXT DEFAULT 'Balai Bahasa Provinsi Lampung',
      verification_status TEXT CHECK(verification_status IN ('draft', 'review', 'verified')) DEFAULT 'draft',
      is_popular INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (language_id) REFERENCES languages(id) ON DELETE CASCADE,
      FOREIGN KEY (dialect_id) REFERENCES dialects(id) ON DELETE SET NULL,
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      role TEXT DEFAULT 'admin',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS favorites (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      word_id INTEGER NOT NULL,
      device_id TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (word_id) REFERENCES words(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS culture_articles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      language_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      category TEXT NOT NULL,
      summary TEXT,
      content TEXT NOT NULL,
      reference TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (language_id) REFERENCES languages(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_words_local ON words(local_word);
    CREATE INDEX IF NOT EXISTS idx_words_cat ON words(category_id);
    CREATE INDEX IF NOT EXISTS idx_words_dialect ON words(dialect_id);
    CREATE INDEX IF NOT EXISTS idx_words_verified ON words(verification_status);
  `);
}

// Parameter undefined (mis. field tidak dikirim klien) dijadikan NULL agar driver tidak melempar error.
const clean = (params) => params.map((p) => (p === undefined ? null : p));

// Universal query runner
export async function query(sql, params = []) {
  if (activeDriver === 'mysql') {
    const [rows] = await mysqlPool.execute(sql, clean(params));
    return rows;
  } else {
    // Convert MySQL '?' params to sqlite compatible statement
    const stmt = sqliteDb.prepare(sql);
    return stmt.all(...clean(params));
  }
}

export async function get(sql, params = []) {
  if (activeDriver === 'mysql') {
    const [rows] = await mysqlPool.execute(sql, clean(params));
    return rows[0] || null;
  } else {
    const stmt = sqliteDb.prepare(sql);
    return stmt.get(...clean(params)) || null;
  }
}

export async function run(sql, params = []) {
  if (activeDriver === 'mysql') {
    const [result] = await mysqlPool.execute(sql, clean(params));
    return {
      insertId: result.insertId,
      changes: result.affectedRows
    };
  } else {
    const stmt = sqliteDb.prepare(sql);
    const result = stmt.run(...clean(params));
    return {
      insertId: result.lastInsertRowid,
      changes: result.changes
    };
  }
}

export function getActiveDriver() {
  return activeDriver;
}
