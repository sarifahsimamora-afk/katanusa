// Metadata tampilan yang dipakai di banyak halaman.
export const STATUS_META = {
  verified: { label: 'Terverifikasi', tone: 'green' },
  review: { label: 'Menunggu Verifikasi', tone: 'amber' },
  draft: { label: 'Draf', tone: 'gray' }
};

export const WORD_TYPES = [
  { value: 'Nomina', label: 'Nomina (Kata Benda)' },
  { value: 'Verba', label: 'Verba (Kata Kerja)' },
  { value: 'Adjektiva', label: 'Adjektiva (Kata Sifat)' },
  { value: 'Numeralia', label: 'Numeralia (Angka)' },
  { value: 'Pronomina', label: 'Pronomina (Kata Ganti)' },
  { value: 'Partikel', label: 'Partikel / Ungkapan' }
];

// "Dialek A (Api / Pesisir)" -> "Dialek A"
export const shortDialect = (name) => (name ? name.replace(/\s*\(.*\)\s*$/, '') : '');

export const cleanPronunciation = (p) => (p ? p.replace(/[[\]]/g, '') : '');

export const formatDate = (value) => {
  if (!value) return '-';
  const d = new Date(String(value).includes('T') ? value : `${String(value).replace(' ', 'T')}Z`);
  if (Number.isNaN(d.getTime())) return '-';
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
};

export const formatNumber = (n) => new Intl.NumberFormat('id-ID').format(Number(n) || 0);
