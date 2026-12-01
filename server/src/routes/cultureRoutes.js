import { Router } from 'express';
import { query, get, run } from '../database/db.js';
import { verifyToken, requireAdmin, optionalAuth } from '../middleware/auth.js';
import { slugify, str } from '../lib/helpers.js';

const router = Router();

// Aksara Lampung (Had Lampung KaGaNga) reference data
const hadLampungData = {
  note: 'Aksara Lampung belum memiliki blok karakter Unicode, sehingga bentuk hurufnya tidak ditampilkan sebagai teks. Nama huruf dan fungsi anak surat di bawah perlu diverifikasi kurator terhadap sumber resmi.',
  name: 'Had Lampung (Aksara Ka-Ga-Nga)',
  description: 'Aksara tradisional Lampung turunan aksara Pallawa/Brahmi yang terdiri dari 20 Kelabai Surat (huruf induk, Ka s.d. Gha) dan berbagai Anak Surat (tanda vokalisasi). Sebagian sumber menghitung 19 huruf induk tanpa Gha.',
  kelabai_surat: [
    { letter: 'Ka', latin: 'ka', phoneme: '/ka/' },
    { letter: 'Ga', latin: 'ga', phoneme: '/ga/' },
    { letter: 'Nga', latin: 'nga', phoneme: '/ŋa/' },
    { letter: 'Pa', latin: 'pa', phoneme: '/pa/' },
    { letter: 'Ba', latin: 'ba', phoneme: '/ba/' },
    { letter: 'Ma', latin: 'ma', phoneme: '/ma/' },
    { letter: 'Ta', latin: 'ta', phoneme: '/ta/' },
    { letter: 'Da', latin: 'da', phoneme: '/da/' },
    { letter: 'Na', latin: 'na', phoneme: '/na/' },
    { letter: 'Ca', latin: 'ca', phoneme: '/tʃa/' },
    { letter: 'Ja', latin: 'ja', phoneme: '/dʒa/' },
    { letter: 'Nya', latin: 'nya', phoneme: '/ɲa/' },
    { letter: 'Ya', latin: 'ya', phoneme: '/ja/' },
    { letter: 'A', latin: 'a', phoneme: '/a/' },
    { letter: 'La', latin: 'la', phoneme: '/la/' },
    { letter: 'Ra', latin: 'ra', phoneme: '/ra/' },
    { letter: 'Sa', latin: 'sa', phoneme: '/sa/' },
    { letter: 'Wa', latin: 'wa', phoneme: '/wa/' },
    { letter: 'Ha', latin: 'ha', phoneme: '/ha/' },
    { letter: 'Gha', latin: 'gha', phoneme: '/ɣa/' }
  ],
  anak_surat: [
    { name: 'Bicek', position: 'Di atas huruf', function: 'Mengubah vokal menjadi e pepet [ə]' },
    { name: 'Ulan (i)', position: 'Di atas huruf', function: 'Mengubah vokal menjadi i [i]' },
    { name: 'Tekelubang', position: 'Di atas huruf', function: 'Menambah konsonan sengau [ng]' },
    { name: 'Rejenjang', position: 'Di atas huruf', function: 'Menambah bunyi getar [r]' },
    { name: 'Bitan (u)', position: 'Di bawah huruf', function: 'Mengubah vokal menjadi u [u]' },
    { name: 'Bitan (o)', position: 'Di bawah huruf', function: 'Mengubah vokal menjadi o [o]' },
    { name: 'Tekenengkung', position: 'Di samping huruf', function: 'Menambah desis akhiran [h]' },
    { name: 'Tanda Nengen (Pangku)', position: 'Di samping huruf', function: 'Mematikan vokal konsonan induk' }
  ]
};

// Sesikun (Peribahasa Lampung)
// CATATAN: teks sesikun di bawah ini belum diverifikasi terhadap sumber tertulis; kurator perlu memeriksanya.
const sesikunList = [
  {
    local_proverb: 'Mak nyepok sai balak, asal seangkonan sai gham rasa.',
    indonesian_meaning: 'Bukan mencari kemewahan yang megah, melainkan kehangatan persaudaraan yang kita junjung bersama.',
    moral_value: 'Mengutamakan keharmonisan, persaudaraan, dan kebersamaan di atas ambisi materialistik semata.',
    category: 'Persaudaraan & Kerukunan'
  },
  {
    local_proverb: 'Kekat huluni helau, tapi dang ngelupako cukut sai mijak tanoh.',
    indonesian_meaning: 'Angkatlah kepala dengan percaya diri, tetapi jangan pernah lupa kaki yang tetap berpijak di tanah.',
    moral_value: 'Bercita-citalah setinggi langit namun tetap memelihara kerendahan hati dan kesadaran asal usul diri.',
    category: 'Kerendahan Hati'
  },
  {
    local_proverb: 'Lamon way lamon rezeki, sangun lamon cawa mak pandai ngelakoni.',
    indonesian_meaning: 'Banyak air banyak rezeki melimpah, namun jangan sampai banyak bicara tanpa mampu membuktikan perbuatan.',
    moral_value: 'Menghargai integritas dan kerja nyata ketimbang tutur kata kosong tanpa pembuktian.',
    category: 'Etos Kerja & Kejujuran'
  },
  {
    local_proverb: 'Kusir pedati pandai nuntun, ulun tuha pandai ngasuh.',
    indonesian_meaning: 'Kusir pedati pandai mengarahkan jalannya gerobak, orang tua bijak pandai membimbing anak cucu.',
    moral_value: 'Pentingnya keteladanan dan bimbingan arif para tetua dalam mendidik generasi penerus bangsa.',
    category: 'Pendidikan & Kepemimpinan'
  }
];

// GET /api/culture/articles - daftar artikel (admin dengan ?full=1 mendapat isi lengkap)
router.get('/articles', optionalAuth, async (req, res) => {
  try {
    const cols = req.isAdmin && req.query.full ? 'a.*,' : 'a.id, a.title, a.slug, a.category, a.summary, a.reference, a.created_at, a.language_id,';
    const articles = await query(
      `SELECT ${cols} l.name as language_name
       FROM culture_articles a JOIN languages l ON a.language_id = l.id
       ORDER BY a.id ASC`
    );
    return res.json({ success: true, data: articles });
  } catch (error) {
    console.error('Culture articles error:', error);
    return res.status(500).json({ success: false, message: 'Gagal mengambil artikel kebudayaan.' });
  }
});

// GET /api/culture/articles/:slug
router.get('/articles/:slug', async (req, res) => {
  try {
    const article = await get(
      `SELECT a.*, l.name as language_name FROM culture_articles a
       JOIN languages l ON a.language_id = l.id WHERE a.slug = ?`,
      [req.params.slug]
    );
    if (!article) return res.status(404).json({ success: false, message: 'Artikel kebudayaan tidak ditemukan.' });
    return res.json({ success: true, data: article });
  } catch (error) {
    console.error('Culture article detail error:', error);
    return res.status(500).json({ success: false, message: 'Gagal mengambil detail artikel.' });
  }
});

async function validateArticle(body, ignoreId = null) {
  const title = str(body.title, 250);
  const category = str(body.category, 120);
  const content = str(body.content, 50000);
  if (!title) return { error: 'Judul artikel wajib diisi.' };
  if (!category) return { error: 'Kategori artikel wajib diisi.' };
  if (!content) return { error: 'Isi artikel wajib diisi.' };
  const languageId = Number(body.language_id) || 1;
  if (!(await get('SELECT id FROM languages WHERE id = ?', [languageId]))) return { error: 'Bahasa tidak ditemukan.' };
  const slug = slugify(body.slug || title);
  const dup = await get('SELECT id FROM culture_articles WHERE slug = ?', [slug]);
  if (dup && String(dup.id) !== String(ignoreId)) return { error: 'Slug artikel sudah dipakai.' };
  return { value: { languageId, title, slug, category, summary: str(body.summary, 1000) || '', content, reference: str(body.reference, 500) || '' } };
}

router.post('/articles', verifyToken, requireAdmin, async (req, res) => {
  try {
    const { error, value: v } = await validateArticle(req.body || {});
    if (error) return res.status(400).json({ success: false, message: error });
    const result = await run(
      'INSERT INTO culture_articles (language_id, title, slug, category, summary, content, reference) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [v.languageId, v.title, v.slug, v.category, v.summary, v.content, v.reference]
    );
    const created = await get('SELECT * FROM culture_articles WHERE id = ?', [result.insertId]);
    return res.status(201).json({ success: true, message: 'Artikel berhasil ditambahkan.', data: created });
  } catch (error) {
    console.error('Create article error:', error);
    return res.status(500).json({ success: false, message: 'Gagal menambahkan artikel.' });
  }
});

router.put('/articles/:id(\\d+)', verifyToken, requireAdmin, async (req, res) => {
  try {
    if (!(await get('SELECT id FROM culture_articles WHERE id = ?', [req.params.id]))) {
      return res.status(404).json({ success: false, message: 'Artikel tidak ditemukan.' });
    }
    const { error, value: v } = await validateArticle(req.body || {}, req.params.id);
    if (error) return res.status(400).json({ success: false, message: error });
    await run(
      'UPDATE culture_articles SET language_id = ?, title = ?, slug = ?, category = ?, summary = ?, content = ?, reference = ? WHERE id = ?',
      [v.languageId, v.title, v.slug, v.category, v.summary, v.content, v.reference, req.params.id]
    );
    const updated = await get('SELECT * FROM culture_articles WHERE id = ?', [req.params.id]);
    return res.json({ success: true, message: 'Artikel berhasil diperbarui.', data: updated });
  } catch (error) {
    console.error('Update article error:', error);
    return res.status(500).json({ success: false, message: 'Gagal memperbarui artikel.' });
  }
});

router.delete('/articles/:id(\\d+)', verifyToken, requireAdmin, async (req, res) => {
  try {
    const existing = await get('SELECT id, title FROM culture_articles WHERE id = ?', [req.params.id]);
    if (!existing) return res.status(404).json({ success: false, message: 'Artikel tidak ditemukan.' });
    await run('DELETE FROM culture_articles WHERE id = ?', [req.params.id]);
    return res.json({ success: true, message: `Artikel "${existing.title}" berhasil dihapus.` });
  } catch (error) {
    console.error('Delete article error:', error);
    return res.status(500).json({ success: false, message: 'Gagal menghapus artikel.' });
  }
});

// GET /api/culture/had-lampung - Aksara Lampung dataset
router.get('/had-lampung', (req, res) => {
  return res.json({
    success: true,
    data: hadLampungData
  });
});

// GET /api/culture/sesikun - Sesikun / Pepatah Lampung
router.get('/sesikun', (req, res) => {
  return res.json({
    success: true,
    data: sesikunList
  });
});

export default router;
