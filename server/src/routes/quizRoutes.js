import { Router } from 'express';
import crypto from 'crypto';
import { query } from '../database/db.js';
import { clampInt } from '../lib/helpers.js';

const router = Router();

/*
 * Kuis dinilai SEPENUHNYA di server.
 * - GET  /generate  -> membuat sesi + soal TANPA kunci jawaban/penjelasan.
 * - POST /answer    -> memeriksa jawaban; baru di sini kunci & pembahasan dikirim.
 * - GET  /result/:session_id -> ringkasan skor akhir.
 * Sesi disimpan di memori (cukup untuk satu instance server; hilang saat restart / setelah 2 jam).
 */
const SESSION_TTL = 2 * 60 * 60 * 1000;
const sessions = new Map();
setInterval(() => {
  const now = Date.now();
  for (const [id, s] of sessions) if (now - s.createdAt > SESSION_TTL) sessions.delete(id);
}, 10 * 60 * 1000).unref();

const QUIZ_TYPES = ['tebak-arti', 'tebak-kata', 'benar-salah', 'isi-kosong'];

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const norm = (s) =>
  String(s ?? '')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

// Ambil pengecoh yang nilainya benar-benar berbeda dari jawaban benar & satu sama lain.
function pickDistractors(pool, word, field, n = 3) {
  const seen = new Set([norm(word[field])]);
  const out = [];
  for (const cand of shuffle(pool)) {
    if (cand.id === word.id) continue;
    const key = norm(cand[field]);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(cand);
    if (out.length === n) break;
  }
  return out;
}

// Kalimat contoh yang memuat kata target -> bisa dijadikan soal isi kosong.
function blankSentence(word) {
  const ex = word.example_local;
  if (!ex || !word.local_word) return null;
  const idx = ex.toLowerCase().indexOf(word.local_word.toLowerCase());
  if (idx === -1) return null;
  return ex.slice(0, idx) + '_____' + ex.slice(idx + word.local_word.length);
}

// GET /api/quiz/generate
router.get('/generate', async (req, res) => {
  try {
    const type = QUIZ_TYPES.includes(req.query.type) ? req.query.type : 'all';
    const questionCount = clampInt(req.query.count, 10, 3, 25);
    const languageId = clampInt(req.query.language_id, 1, 1, 1000000);

    // Hanya kosakata terverifikasi
    const words = await query(
      `SELECT w.id, w.local_word, w.indonesian_meaning, w.word_type, w.pronunciation,
              w.example_local, w.example_indonesian, c.name as category_name, d.name as dialect_name
       FROM words w
       LEFT JOIN categories c ON w.category_id = c.id
       LEFT JOIN dialects d ON w.dialect_id = d.id
       WHERE w.verification_status = 'verified' AND w.language_id = ?`,
      [languageId]
    );

    if (words.length < 5) {
      return res.status(400).json({
        success: false,
        message: 'Kosakata terverifikasi belum cukup untuk menyusun kuis (minimal 5 kata).'
      });
    }

    const blankable = words.filter((w) => blankSentence(w));
    if (type === 'isi-kosong' && blankable.length < 3) {
      return res.status(400).json({ success: false, message: 'Belum ada cukup kalimat contoh untuk mode Isi Kosong.' });
    }

    const pool = type === 'isi-kosong' ? blankable : words;
    const selected = shuffle(pool).slice(0, questionCount);
    const cycle = ['tebak-arti', 'tebak-kata', 'benar-salah', 'isi-kosong'];

    const publicQuestions = [];
    const answerKey = [];

    selected.forEach((word, index) => {
      let chosen = type === 'all' ? cycle[index % cycle.length] : type;
      if (chosen === 'isi-kosong' && !blankSentence(word)) chosen = 'tebak-arti';

      const base = { id: index + 1, type: chosen, word_type: word.word_type, category: word.category_name };
      const detail = { example_local: word.example_local, example_indonesian: word.example_indonesian };

      if (chosen === 'tebak-arti') {
        const options = shuffle([word.indonesian_meaning, ...pickDistractors(words, word, 'indonesian_meaning').map((d) => d.indonesian_meaning)]);
        publicQuestions.push({
          ...base, title: 'Tebak Arti Kata', prompt: 'Apakah arti dari kosakata bahasa daerah berikut?',
          target_word: word.local_word, pronunciation: word.pronunciation, dialect: word.dialect_name, options
        });
        answerKey.push({ correct: word.indonesian_meaning, explanation: `"${word.local_word}" berarti "${word.indonesian_meaning}".`, ...detail });
      } else if (chosen === 'tebak-kata') {
        const options = shuffle([word.local_word, ...pickDistractors(words, word, 'local_word').map((d) => d.local_word)]);
        publicQuestions.push({
          ...base, title: 'Tebak Kosakata Daerah', prompt: 'Pilihlah kosakata bahasa daerah yang memiliki arti:',
          target_meaning: word.indonesian_meaning, options
        });
        answerKey.push({ correct: word.local_word, explanation: `Arti "${word.indonesian_meaning}" dalam bahasa daerah adalah "${word.local_word}".`, ...detail });
      } else if (chosen === 'benar-salah') {
        const distractor = pickDistractors(words, word, 'indonesian_meaning', 1)[0];
        const isTrue = !distractor || crypto.randomInt(2) === 0;
        const displayed = isTrue ? word.indonesian_meaning : distractor.indonesian_meaning;
        publicQuestions.push({
          ...base, title: 'Benar atau Salah?', prompt: 'Tentukan apakah pasangan kosakata dan artinya di bawah ini sudah tepat:',
          target_word: word.local_word, displayed_meaning: displayed, dialect: word.dialect_name, options: ['Benar', 'Salah']
        });
        answerKey.push({
          correct: isTrue ? 'Benar' : 'Salah',
          explanation: isTrue
            ? `Tepat! Kosakata "${word.local_word}" memang berarti "${word.indonesian_meaning}".`
            : `Salah! Kosakata "${word.local_word}" sebenarnya berarti "${word.indonesian_meaning}", bukan "${displayed}".`,
          ...detail
        });
      } else {
        // isi-kosong: contoh kalimat dengan satu kata dihilangkan; pengguna mengetik kata tersebut
        publicQuestions.push({
          ...base, title: 'Isi Kosong', prompt: 'Lengkapi kalimat bahasa daerah berikut dengan kata yang tepat:',
          sentence: blankSentence(word), hint: word.indonesian_meaning, input: 'text'
        });
        answerKey.push({
          correct: word.local_word,
          explanation: `Kata yang tepat adalah "${word.local_word}" yang berarti "${word.indonesian_meaning}".`,
          example_local: word.example_local, example_indonesian: word.example_indonesian
        });
      }
    });

    const sessionId = crypto.randomUUID();
    sessions.set(sessionId, {
      createdAt: Date.now(),
      key: answerKey,
      types: publicQuestions.map((q) => q.type),
      results: new Array(answerKey.length).fill(null)
    });

    return res.json({
      success: true,
      session_id: sessionId,
      total_questions: publicQuestions.length,
      mode: type,
      questions: publicQuestions
    });
  } catch (error) {
    console.error('Quiz generation error:', error);
    return res.status(500).json({ success: false, message: 'Gagal membuat sesi kuis.' });
  }
});

function summarize(s) {
  const answered = s.results.filter(Boolean).length;
  const score = s.results.filter((r) => r && r.correct).length;
  return { score, answered, total: s.key.length };
}

// POST /api/quiz/answer  { session_id, question_id, answer }
router.post('/answer', (req, res) => {
  const { session_id, question_id, answer } = req.body || {};
  const s = sessions.get(session_id);
  if (!s) return res.status(404).json({ success: false, message: 'Sesi kuis tidak ditemukan atau sudah berakhir. Mulai kuis baru.' });

  const idx = Number(question_id) - 1;
  if (!Number.isInteger(idx) || idx < 0 || idx >= s.key.length) {
    return res.status(400).json({ success: false, message: 'Nomor soal tidak valid.' });
  }
  if (typeof answer !== 'string' || !answer.trim() || answer.length > 500) {
    return res.status(400).json({ success: false, message: 'Jawaban tidak boleh kosong.' });
  }

  // Satu soal hanya bisa dijawab sekali (jawaban pertama yang dinilai)
  if (!s.results[idx]) {
    const k = s.key[idx];
    const correct = s.types[idx] === 'isi-kosong' ? norm(answer) === norm(k.correct) : answer === k.correct;
    s.results[idx] = { correct, answer: answer.trim(), correct_answer: k.correct, explanation: k.explanation,
      example_local: k.example_local, example_indonesian: k.example_indonesian };
  }
  const r = s.results[idx];
  return res.json({ success: true, ...r, ...summarize(s) });
});

// GET /api/quiz/result/:session_id
router.get('/result/:session_id', (req, res) => {
  const s = sessions.get(req.params.session_id);
  if (!s) return res.status(404).json({ success: false, message: 'Sesi kuis tidak ditemukan atau sudah berakhir.' });
  const sum = summarize(s);
  return res.json({
    success: true,
    ...sum,
    percentage: sum.total ? Math.round((sum.score / sum.total) * 100) : 0,
    results: s.results.map((r, i) => (r ? { question_id: i + 1, ...r } : { question_id: i + 1, correct: false, answer: null }))
  });
});

export default router;
