// Uji end-to-end backend KataNusa. Jalankan server dulu (npm run server), lalu: npm run test:api
// Variabel opsional: API_URL, TEST_ADMIN_EMAIL, TEST_ADMIN_PASSWORD
const BASE = process.env.API_URL || 'http://localhost:5000/api';
const EMAIL = process.env.TEST_ADMIN_EMAIL || 'admin@katanusa.id';
const PASSWORD = process.env.TEST_ADMIN_PASSWORD || 'admin123';

let passed = 0, failed = 0;
const ok = (cond, name, extra = '') => {
  if (cond) { passed++; console.log(`[PASS] ${name}`); }
  else { failed++; console.log(`[FAIL] ${name} ${extra}`); }
};

async function api(path, { method = 'GET', body, token } = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined
  });
  let data = {};
  try { data = await res.json(); } catch { /* bukan JSON */ }
  return { status: res.status, data };
}

(async () => {
  console.log('🧪 KataNusa API — pengujian end-to-end\n');
  const cleanup = { words: [], users: [], cats: [] };
  let token;
  try {
    const health = await api('/health');
    ok(health.data.status === 'ok', 'Health check');

    // --- Autentikasi
    const bad = await api('/auth/login', { method: 'POST', body: { email: EMAIL, password: 'salah-total' } });
    ok(bad.status === 401, 'Login password salah ditolak (401)');
    const login = await api('/auth/login', { method: 'POST', body: { email: EMAIL, password: PASSWORD } });
    ok(login.status === 200 && login.data.token, 'Login admin berhasil');
    token = login.data.token;
    ok((await api('/auth/me', { token: 'token.palsu.sekali' })).status === 401, 'Token palsu ditolak');
    ok((await api('/users')).status === 401, '/users tanpa token ditolak');
    ok((await api('/admin/stats')).status === 401, '/admin/stats tanpa token ditolak');
    ok((await api('/words', { method: 'POST', body: { local_word: 'x', indonesian_meaning: 'y' } })).status === 401, 'Tambah kata tanpa token ditolak');

    // --- Visibilitas data publik
    const draft = await api('/words', { method: 'POST', token, body: { local_word: 'ZzDrafUji', indonesian_meaning: 'kata draf uji', verification_status: 'draft' } });
    ok(draft.status === 201, 'Admin membuat kata draf');
    cleanup.words.push(draft.data.data?.id);
    const pub = await api('/words?q=ZzDrafUji');
    ok(pub.data.pagination.total === 0, 'Kata draf TIDAK tampil di publik');
    ok((await api(`/words/${draft.data.data.id}`)).status === 404, 'Detail kata draf = 404 untuk publik');
    ok((await api('/words?q=ZzDrafUji&status=draft')).data.pagination.total === 0, 'Publik tidak bisa memaksa status=draft');
    const adm = await api('/words?q=ZzDrafUji&status=all', { token });
    ok(adm.data.pagination.total === 1, 'Admin dapat melihat kata draf');
    const allPub = await api('/words?limit=100');
    ok(allPub.data.data.every((w) => w.verification_status === 'verified'), 'Semua kata publik berstatus terverifikasi');
    ok((await api('/words/suggestions?q=ZzDraf')).data.suggestions.length === 0, 'Saran pencarian publik tidak membocorkan draf');

    // --- Update parsial (bug lama: field undefined membuat PUT gagal)
    const upd = await api(`/words/${draft.data.data.id}`, { method: 'PUT', token, body: { local_word: 'ZzDrafUji2', indonesian_meaning: 'diubah', verification_status: 'verified' } });
    ok(upd.status === 200 && upd.data.data.local_word === 'ZzDrafUji2', 'PUT parsial (tanpa semua field) berhasil');
    ok((await api('/words?q=ZzDrafUji2')).data.pagination.total === 1, 'Setelah diverifikasi, kata tampil di publik');
    ok((await api(`/words/${draft.data.data.id}`, { method: 'PUT', token, body: { local_word: 'A', indonesian_meaning: 'B', verification_status: 'ngawur' } })).status === 400, 'Status verifikasi tidak valid ditolak');
    ok((await api('/words', { method: 'POST', token, body: { local_word: 'A', indonesian_meaning: 'B', audio_url: 'javascript:alert(1)' } })).status === 400, 'URL audio berbahaya ditolak');

    // --- Filter
    const nomina = await api('/words?word_type=Nomina&limit=100');
    const nominaAll = await api('/words?limit=100');
    const expected = nominaAll.data.data.filter((w) => /(^|\/\s*)Nomina(\s*\/|$)/.test(w.word_type)).length;
    ok(nomina.data.pagination.total === expected && expected > 0, `Filter jenis kata "Nomina" mencocokkan nilai gabungan (${nomina.data.pagination.total}/${expected})`);
    ok((await api('/words?q=%25')).data.pagination.total === 0, 'Karakter % pada pencarian diperlakukan sebagai teks');
    const dia = (await api('/languages/1/dialects')).data.data;
    ok(dia.length > 0, 'Daftar dialek tersedia');
    const byDialect = await api(`/words?dialect_id=${dia[0].id}&limit=100`);
    ok(byDialect.data.data.every((w) => w.dialect_id === dia[0].id), 'Filter dialek bekerja');

    // --- Kategori
    const cats = (await api('/categories')).data.data;
    ok(cats.length > 0, 'Daftar kategori');
    const sumPublic = cats.reduce((a, c) => a + Number(c.word_count), 0);
    const totalPublic = (await api('/words?limit=100')).data.pagination.total;
    ok(sumPublic <= totalPublic, 'Jumlah kata per kategori hanya menghitung yang terverifikasi');
    const nc = await api('/categories', { method: 'POST', token, body: { name: 'Kategori Uji' } });
    ok(nc.status === 201, 'Buat kategori'); cleanup.cats.push(nc.data.data?.id);
    ok((await api('/categories', { method: 'POST', token, body: { name: 'Kategori Uji' } })).status === 400, 'Slug kategori duplikat ditolak');

    // --- Kuis
    const quiz = await api('/quiz/generate?type=all&count=8');
    ok(quiz.status === 200 && quiz.data.session_id && quiz.data.questions.length === 8, 'Kuis dibuat dengan session_id');
    const leaked = JSON.stringify(quiz.data).match(/correct_answer|"explanation"|example_indonesian/);
    ok(!leaked, 'Payload kuis TIDAK memuat kunci jawaban / pembahasan', leaked ? `bocor: ${leaked[0]}` : '');
    ok(quiz.data.questions.every((q) => q.type !== 'tebak-arti' || new Set(q.options).size === 4), 'Pilihan jawaban tidak duplikat');
    const q1 = quiz.data.questions[0];
    const wrongOpt = q1.options?.[0] ?? 'zzz';
    const a1 = await api('/quiz/answer', { method: 'POST', body: { session_id: quiz.data.session_id, question_id: 1, answer: wrongOpt } });
    ok(a1.status === 200 && typeof a1.data.correct === 'boolean' && a1.data.correct_answer, 'Jawaban dinilai server (+ pembahasan dikirim setelah menjawab)');
    const again = await api('/quiz/answer', { method: 'POST', body: { session_id: quiz.data.session_id, question_id: 1, answer: a1.data.correct_answer } });
    ok(again.data.correct === a1.data.correct, 'Soal tidak bisa dijawab ulang untuk mengubah nilai');
    // jawab benar semua soal pilihan: ambil kunci dari respons pertama lalu kirim ulang tidak bisa — jadi uji lewat soal lain
    let correctCount = 0;
    for (const q of quiz.data.questions.slice(1)) {
      const probe = await api('/quiz/answer', { method: 'POST', body: { session_id: quiz.data.session_id, question_id: q.id, answer: q.options?.[0] ?? 'x' } });
      if (probe.data.correct) correctCount++;
    }
    const result = await api(`/quiz/result/${quiz.data.session_id}`);
    ok(result.data.total === 8 && result.data.answered === 8 && result.data.score >= 0, `Ringkasan skor dari server (skor ${result.data.score}/8)`);
    ok((await api('/quiz/answer', { method: 'POST', body: { session_id: 'tidak-ada', question_id: 1, answer: 'x' } })).status === 404, 'Sesi kuis tidak valid = 404');
    const blank = await api('/quiz/generate?type=isi-kosong&count=3');
    ok(blank.status === 200 && blank.data.questions.every((q) => q.sentence.includes('_____')), 'Mode Isi Kosong menghasilkan kalimat rumpang');

    // --- Budaya, bahasa, statistik
    const arts = await api('/culture/articles');
    ok(arts.data.data.length >= 1, 'Artikel budaya');
    ok(!('content' in arts.data.data[0]), 'Daftar artikel publik tidak mengirim isi penuh');
    const had = await api('/culture/had-lampung');
    ok(had.data.data.kelabai_surat.length === 20 && !('kaganga' in had.data.data.kelabai_surat[0]), 'Data aksara: 20 huruf, tanpa glyph Unicode keliru');
    const pst = await api('/stats');
    ok(pst.data.stats.words > 0 && pst.data.stats.dialects > 0, 'Statistik publik dari database');
    const ast = await api('/admin/stats', { token });
    ok(ast.data.stats.growth.length === 6 && ast.data.stats.totalWords >= pst.data.stats.words, 'Statistik admin (termasuk grafik pertumbuhan)');
    ok(ast.data.stats.statusCounts.verified + ast.data.stats.statusCounts.review + ast.data.stats.statusCounts.draft === ast.data.stats.totalWords, 'Total status = total kosakata');

    // --- Pengguna
    const nu = await api('/users', { method: 'POST', token, body: { name: 'Uji', email: `uji${Date.now()}@example.com`, password: 'pendek' } });
    ok(nu.status === 400, 'Password pendek ditolak');
    const nu2 = await api('/users', { method: 'POST', token, body: { name: 'Uji', email: `uji${Date.now()}@example.com`, password: 'passwordpanjang1' } });
    ok(nu2.status === 201 && !('password' in nu2.data.data), 'Buat pengguna (hash tidak dikirim balik)'); cleanup.users.push(nu2.data.data?.id);
    const list = await api('/users', { token });
    ok(list.data.data.every((u) => !('password' in u)), 'Daftar pengguna tanpa password');
    ok((await api(`/users/${login.data.user.id}`, { method: 'DELETE', token })).status === 400, 'Tidak bisa menghapus akun sendiri');

    // --- Bahasa & dialek
    const nl = await api('/languages', { method: 'POST', token, body: { name: 'Bahasa Uji', code: `uji${Date.now()}`, is_active: 0 } });
    ok(nl.status === 201, 'Buat bahasa'); 
    const nd = await api(`/languages/${nl.data.data.id}/dialects`, { method: 'POST', token, body: { name: 'Dialek Uji' } });
    ok(nd.status === 201, 'Buat dialek');
    ok((await api(`/languages/dialects/${nd.data.data.id}`, { method: 'PUT', token, body: { name: 'Dialek Uji 2' } })).data.data.name === 'Dialek Uji 2', 'Ubah dialek');
    ok((await api(`/languages/dialects/${nd.data.data.id}`, { method: 'DELETE', token })).status === 200, 'Hapus dialek');
    ok((await api(`/languages/${nl.data.data.id}`, { method: 'DELETE', token })).status === 200, 'Hapus bahasa kosong');
    ok((await api('/languages/1', { method: 'DELETE', token })).status === 409, 'Bahasa yang masih punya kosakata tidak bisa dihapus');
  } catch (err) {
    failed++;
    console.error('\n❌ Error tak terduga:', err.message);
  } finally {
    if (token) {
      for (const id of cleanup.words) if (id) await api(`/words/${id}`, { method: 'DELETE', token });
      for (const id of cleanup.users) if (id) await api(`/users/${id}`, { method: 'DELETE', token });
      for (const id of cleanup.cats) if (id) await api(`/categories/${id}`, { method: 'DELETE', token });
    }
  }
  console.log(`\n${failed === 0 ? '🌟' : '⚠️'} Hasil: ${passed} lulus, ${failed} gagal`);
  process.exit(failed === 0 ? 0 : 1);
})();
