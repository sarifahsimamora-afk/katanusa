// Utilitas kecil yang dipakai bersama oleh route.

export function clampInt(value, def, min, max) {
  const n = parseInt(value, 10);
  if (Number.isNaN(n)) return def;
  return Math.min(max, Math.max(min, n));
}

// Escape karakter wildcard LIKE agar input pengguna diperlakukan sebagai teks biasa.
export function likeTerm(text, mode = 'contains') {
  const esc = String(text).replace(/[\\%_]/g, (m) => `\\${m}`);
  if (mode === 'starts') return `${esc}%`;
  return `%${esc}%`;
}

export const LIKE_ESCAPE = " ESCAPE '\\'";

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function str(v, max = 5000) {
  if (v === undefined || v === null) return undefined;
  return String(v).trim().slice(0, max);
}

export function emptyToNull(v) {
  return v === undefined || v === null || v === '' ? null : v;
}

export function isValidAudioUrl(url) {
  if (!url) return true;
  return /^\/uploads\/audio\/[A-Za-z0-9._-]+$/.test(url) || /^https:\/\/[^\s]+$/.test(url);
}
