/*
 * Klien API KataNusa.
 * - Tidak ada lagi "data contoh" diam-diam: jika server bermasalah, error ditampilkan ke pengguna.
 * - 401 pada permintaan berotentikasi memicu event 'katanusa:unauthorized' (AuthContext akan logout).
 */
const API_BASE = '/api';
const TOKEN_KEY = 'katanusa_admin_token';

export class ApiError extends Error {
  constructor(message, { status = 0, network = false } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.network = network;
  }
}

// Token admin HANYA dikirim untuk permintaan yang memang butuh (tulis data, /auth, /users, /admin, atau auth:true).
// Dengan begitu halaman publik tidak pernah menampilkan draf, walau admin sedang login.
const needsAuth = (endpoint, method) =>
  method !== 'GET' || /^\/(auth|users|admin)(\/|$)/.test(endpoint);

async function request(endpoint, { method = 'GET', body, signal, auth } = {}) {
  const headers = {};
  const isForm = typeof FormData !== 'undefined' && body instanceof FormData;
  if (body && !isForm) headers['Content-Type'] = 'application/json';

  const token = localStorage.getItem(TOKEN_KEY);
  const sendAuth = auth ?? needsAuth(endpoint, method);
  if (token && sendAuth) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${API_BASE}${endpoint}`, {
      method,
      headers,
      body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
      signal
    });
  } catch (err) {
    if (err?.name === 'AbortError') throw err;
    throw new ApiError('Tidak dapat terhubung ke server. Pastikan backend sedang berjalan lalu coba lagi.', { network: true });
  }

  const text = await res.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    // Mis. proxy Vite mengembalikan halaman kosong/HTML saat backend mati
    throw new ApiError(
      res.status >= 500 || res.status === 404
        ? 'Server tidak merespons dengan benar. Pastikan backend sedang berjalan.'
        : `Respons server tidak valid (status ${res.status}).`,
      { status: res.status, network: res.status >= 500 || res.status === 404 }
    );
  }

  if (!res.ok) {
    if (res.status === 401 && token && sendAuth && endpoint !== '/auth/login') {
      window.dispatchEvent(new Event('katanusa:unauthorized'));
    }
    throw new ApiError(data.message || `Permintaan gagal (status ${res.status}).`, { status: res.status });
  }
  return data;
}

const qs = (params = {}) => {
  const q = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') q.append(k, v);
  });
  const s = q.toString();
  return s ? `?${s}` : '';
};

const json = (method, body) => ({ method, body });

export const api = {
  // Kosakata
  // admin=true -> sertakan token agar draf/menunggu verifikasi ikut tampil (hanya dipakai panel admin)
  getWords: (params, { signal, admin = false } = {}) => request(`/words${qs(params)}`, { signal, auth: admin }),
  getWordById: (id, { admin = false } = {}) => request(`/words/${id}`, { auth: admin }),
  getSuggestions: (q, signal) => request(`/words/suggestions${qs({ q })}`, { signal }),
  getWordOfTheDay: () => request('/words/word-of-the-day'),
  getPopularWords: (limit = 8) => request(`/words/popular${qs({ limit })}`),
  createWord: (data) => request('/words', json('POST', data)),
  updateWord: (id, data) => request(`/words/${id}`, json('PUT', data)),
  deleteWord: (id) => request(`/words/${id}`, { method: 'DELETE' }),

  // Kategori
  getCategories: ({ admin = false } = {}) => request('/categories', { auth: admin }),
  createCategory: (data) => request('/categories', json('POST', data)),
  updateCategory: (id, data) => request(`/categories/${id}`, json('PUT', data)),
  deleteCategory: (id) => request(`/categories/${id}`, { method: 'DELETE' }),

  // Bahasa & dialek
  getLanguages: ({ admin = false } = {}) => request('/languages', { auth: admin }),
  createLanguage: (data) => request('/languages', json('POST', data)),
  updateLanguage: (id, data) => request(`/languages/${id}`, json('PUT', data)),
  deleteLanguage: (id) => request(`/languages/${id}`, { method: 'DELETE' }),
  getDialects: (languageId = 1, { admin = false } = {}) => request(`/languages/${languageId}/dialects`, { auth: admin }),
  getAllDialects: ({ admin = false } = {}) => request('/languages/dialects/all', { auth: admin }),
  createDialect: (languageId, data) => request(`/languages/${languageId}/dialects`, json('POST', data)),
  updateDialect: (id, data) => request(`/languages/dialects/${id}`, json('PUT', data)),
  deleteDialect: (id) => request(`/languages/dialects/${id}`, { method: 'DELETE' }),

  // Kuis (dinilai oleh server)
  getQuiz: (type = 'all', count = 10, languageId = 1) => request(`/quiz/generate${qs({ type, count, language_id: languageId })}`),
  answerQuiz: (sessionId, questionId, answer) =>
    request('/quiz/answer', json('POST', { session_id: sessionId, question_id: questionId, answer })),
  getQuizResult: (sessionId) => request(`/quiz/result/${sessionId}`),

  // Budaya
  getCultureArticles: ({ full = false } = {}) => request(`/culture/articles${full ? '?full=1' : ''}`, { auth: full }),
  getCultureArticle: (slug) => request(`/culture/articles/${slug}`),
  getHadLampung: () => request('/culture/had-lampung'),
  getSesikun: () => request('/culture/sesikun'),
  createArticle: (data) => request('/culture/articles', json('POST', data)),
  updateArticle: (id, data) => request(`/culture/articles/${id}`, json('PUT', data)),
  deleteArticle: (id) => request(`/culture/articles/${id}`, { method: 'DELETE' }),

  // Autentikasi & pengguna
  login: (email, password) => request('/auth/login', json('POST', { email, password })),
  getMe: () => request('/auth/me'),
  updateProfile: (data) => request('/auth/profile', json('PUT', data)),
  changePassword: (data) => request('/auth/password', json('PUT', data)),
  getUsers: () => request('/users'),
  createUser: (data) => request('/users', json('POST', data)),
  updateUser: (id, data) => request(`/users/${id}`, json('PUT', data)),
  deleteUser: (id) => request(`/users/${id}`, { method: 'DELETE' }),

  // Statistik
  getPublicStats: () => request('/stats'),
  getAdminStats: () => request('/admin/stats'),

  // Unggah audio (admin)
  uploadAudio: (file) => {
    const fd = new FormData();
    fd.append('audio', file);
    return request('/upload/audio', { method: 'POST', body: fd });
  }
};
