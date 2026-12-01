import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';

const AppContext = createContext();

/*
 * Routing berbasis hash (#/kamus, #/kamus/12, #/admin/kosakata, ...), sehingga tombol Back,
 * refresh, dan tautan langsung berfungsi tanpa library tambahan. ID tab lama tetap dipakai.
 */
const TAB_PATHS = {
  home: '/',
  dictionary: '/kamus',
  categories: '/kategori',
  quiz: '/kuis',
  culture: '/budaya',
  favorites: '/favorit',
  about: '/tentang',
  admin: '/admin'
};

function parseHash() {
  const raw = (window.location.hash || '').replace(/^#/, '') || '/';
  const parts = raw.split('?')[0].split('/').filter(Boolean);
  const first = parts[0] || '';
  if (!first) return { tab: 'home' };
  if (first === 'kamus' && parts[1] && /^\d+$/.test(parts[1])) return { tab: 'word', id: parts[1] };
  const tab = Object.keys(TAB_PATHS).find((t) => TAB_PATHS[t] === `/${first}`);
  if (tab === 'admin') return { tab, section: parts[1] || 'dashboard' };
  return { tab: tab || 'home' };
}

function buildHash(tab, opts = {}) {
  if (tab === 'word') return `#/kamus/${opts.id}`;
  if (tab === 'admin') return `#/admin${opts.section && opts.section !== 'dashboard' ? `/${opts.section}` : ''}`;
  return `#${TAB_PATHS[tab] || '/'}`;
}

const TAB_TITLES = {
  home: 'Beranda', dictionary: 'Kamus', word: 'Detail Kata', categories: 'Kategori', quiz: 'Kuis',
  culture: 'Budaya & Aksara', favorites: 'Favorit', about: 'Tentang', admin: 'Panel Admin'
};

export function AppProvider({ children }) {
  const [route, setRoute] = useState(parseHash);

  // Bahasa aktif (v1: Bahasa Lampung)
  const [selectedLanguage, setSelectedLanguage] = useState({ id: 1, name: 'Bahasa Lampung', code: 'lampung' });

  // Filter kamus yang dibawa dari halaman lain
  const [globalSearch, setGlobalSearch] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('');
  const [selectedDialectFilter, setSelectedDialectFilter] = useState('');

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('katanusa_favorites'));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [toasts, setToasts] = useState([]);
  const toastId = useRef(0);

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Scroll ke atas & judul tab setiap pindah halaman
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = `${TAB_TITLES[route.tab] || 'KataNusa'} — KataNusa`;
  }, [route.tab, route.id, route.section]);

  useEffect(() => {
    try {
      localStorage.setItem('katanusa_favorites', JSON.stringify(favorites));
    } catch (err) {
      console.error('Gagal menyimpan favorit:', err);
    }
  }, [favorites]);

  const navigate = useCallback((tab, opts = {}) => {
    const next = buildHash(tab, opts);
    if (window.location.hash === next) setRoute(parseHash());
    else window.location.hash = next;
  }, []);

  const setActiveTab = useCallback((tab) => navigate(tab), [navigate]);

  const showToast = useCallback((message, type = 'success') => {
    const id = ++toastId.current;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4000);
  }, []);
  const dismissToast = useCallback((id) => setToasts((prev) => prev.filter((t) => t.id !== id)), []);

  const toggleFavorite = (word) => {
    if (!word || !word.id) return;
    if (favorites.some((f) => f.id === word.id)) {
      setFavorites((prev) => prev.filter((f) => f.id !== word.id));
      showToast(`"${word.local_word}" dihapus dari favorit.`, 'info');
    } else {
      // Simpan ringkasan saja (bukan seluruh objek detail)
      const { relatedWords, ...snapshot } = word; // eslint-disable-line no-unused-vars
      setFavorites((prev) => [...prev, snapshot]);
      showToast(`"${word.local_word}" ditambahkan ke favorit.`, 'success');
    }
  };
  const isFavorite = (wordId) => favorites.some((f) => f.id === wordId);

  // Halaman detail kata: terima objek kata atau id
  const openWordDetail = (wordOrId) => {
    const id = typeof wordOrId === 'object' && wordOrId !== null ? wordOrId.id : wordOrId;
    if (id) navigate('word', { id });
  };

  const navigateToDictionary = (search = '', categorySlug = '', dialectId = '') => {
    setGlobalSearch(search);
    setSelectedCategoryFilter(categorySlug);
    setSelectedDialectFilter(dialectId);
    navigate('dictionary');
  };

  return (
    <AppContext.Provider
      value={{
        route,
        activeTab: route.tab,
        setActiveTab,
        navigate,
        selectedLanguage,
        setSelectedLanguage,
        globalSearch,
        setGlobalSearch,
        selectedCategoryFilter,
        setSelectedCategoryFilter,
        selectedDialectFilter,
        setSelectedDialectFilter,
        favorites,
        toggleFavorite,
        isFavorite,
        openWordDetail,
        navigateToDictionary,
        toasts,
        showToast,
        dismissToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within an AppProvider');
  return ctx;
}
