import React, { useEffect, useState, useCallback, useRef } from 'react';
import { Search, RotateCcw, LayoutGrid, List, SearchX, Library } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import WordCard from '../components/common/WordCard';
import AudioPlayer from '../components/common/AudioPlayer';
import { Button, EmptyState, ErrorState, Pagination, PageBanner, Select, Spinner, Badge } from '../components/ui/ui';
import { BatikMotif } from '../components/common/Illustrations';
import { shortDialect, WORD_TYPES } from '../lib/format';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const PAGE_SIZE = 12;

export default function DictionaryPage() {
  const { navigate, globalSearch, setGlobalSearch, selectedCategoryFilter, setSelectedCategoryFilter, selectedDialectFilter, setSelectedDialectFilter, openWordDetail, isFavorite, toggleFavorite } = useApp();

  const [search, setSearch] = useState(globalSearch || '');
  const [languageId, setLanguageId] = useState('1');
  const [dialectId, setDialectId] = useState(selectedDialectFilter || '');
  const [categorySlug, setCategorySlug] = useState(selectedCategoryFilter || '');
  const [wordType, setWordType] = useState('');
  const [letter, setLetter] = useState('');
  const [sort, setSort] = useState('az');
  const [view, setView] = useState('grid');
  const [page, setPage] = useState(1);

  const [languages, setLanguages] = useState([]);
  const [dialects, setDialects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [data, setData] = useState({ words: [], total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const reqId = useRef(0);

  // Referensi filter (bahasa, kategori)
  useEffect(() => {
    api.getLanguages().then((r) => setLanguages(r.data || [])).catch(() => {});
    api.getCategories().then((r) => setCategories(r.data || [])).catch(() => {});
  }, []);
  // Dialek mengikuti bahasa terpilih
  useEffect(() => {
    api.getDialects(languageId).then((r) => setDialects(r.data || [])).catch(() => setDialects([]));
  }, [languageId]);

  const load = useCallback(async () => {
    const id = ++reqId.current;
    setLoading(true); setError('');
    try {
      const res = await api.getWords({
        q: search.trim(), language_id: languageId, dialect_id: dialectId, category: categorySlug,
        word_type: wordType, letter, sort, page, limit: PAGE_SIZE
      });
      if (id !== reqId.current) return; // abaikan respons usang
      setData({ words: res.data, total: res.pagination.total, totalPages: res.pagination.totalPages });
    } catch (err) {
      if (id === reqId.current) setError(err.message);
    } finally {
      if (id === reqId.current) setLoading(false);
    }
  }, [search, languageId, dialectId, categorySlug, wordType, letter, sort, page]);

  // Debounce pencarian teks; filter lain langsung
  useEffect(() => {
    const t = setTimeout(load, 220);
    return () => clearTimeout(t);
  }, [load]);

  const change = (setter) => (v) => { setter(v); setPage(1); };
  const hasFilters = search || dialectId || categorySlug || wordType || letter || languageId !== '1';

  const reset = () => {
    setSearch(''); setDialectId(''); setCategorySlug(''); setWordType(''); setLetter(''); setLanguageId('1'); setPage(1);
    setGlobalSearch(''); setSelectedCategoryFilter(''); setSelectedDialectFilter('');
  };

  const activeCategory = categories.find((c) => c.slug === categorySlug);

  return (
    <div className="w-full px-4 sm:px-8 pt-5 pb-10">
      <PageBanner
        crumbs={[{ label: 'Beranda', onClick: () => navigate('home') }, { label: 'Kamus' }]}
        title="Kamus Digital"
        description="Cari dan jelajahi kosakata bahasa daerah Indonesia, lengkap dengan arti, pelafalan, dan contoh kalimat."
        art={<BatikMotif className="h-full w-auto max-w-full" />}
      />
      <div className="relative pt-6">
        {/* Pencarian */}
        <div className="flex items-center bg-white rounded-2xl shadow-card p-2 mb-6 focus-within:ring-4 focus-within:ring-primary/20 transition-all">
          <Search className="w-5 h-5 text-charcoal-light ml-3" aria-hidden="true" />
          <input
            value={search}
            onChange={(e) => change(setSearch)(e.target.value)}
            placeholder="Cari kata atau arti di sini…"
            aria-label="Cari kosakata"
            className="flex-1 min-w-0 bg-transparent px-3 py-3 text-base text-charcoal placeholder-charcoal-light focus:outline-none"
          />
          <Button size="lg" className="hidden sm:inline-flex !px-8" onClick={load}>Cari</Button>
        </div>

        {/* Filter */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 items-end mb-6">
          <label className="block">
            <span className="block text-sm text-charcoal mb-1.5">Bahasa</span>
            <Select value={languageId} onChange={(e) => { change(setLanguageId)(e.target.value); setDialectId(''); }}>
              {languages.length === 0 && <option value="1">Bahasa Lampung</option>}
              {languages.map((l) => <option key={l.id} value={l.id} disabled={!l.is_active && Number(l.word_count) === 0}>{l.name}{!l.is_active && Number(l.word_count) === 0 ? ' (segera hadir)' : ''}</option>)}
            </Select>
          </label>
          <label className="block">
            <span className="block text-sm text-charcoal mb-1.5">Dialek</span>
            <Select value={dialectId} onChange={(e) => change(setDialectId)(e.target.value)}>
              <option value="">Semua Dialek</option>
              {dialects.map((d) => <option key={d.id} value={d.id}>{shortDialect(d.name) || d.name}</option>)}
            </Select>
          </label>
          <label className="block">
            <span className="block text-sm text-charcoal mb-1.5">Kategori</span>
            <Select value={categorySlug} onChange={(e) => change(setCategorySlug)(e.target.value)}>
              <option value="">Semua Kategori</option>
              {categories.map((c) => <option key={c.id} value={c.slug}>{c.name} ({c.word_count})</option>)}
            </Select>
          </label>
          <label className="block">
            <span className="block text-sm text-charcoal mb-1.5">Jenis Kata</span>
            <Select value={wordType} onChange={(e) => change(setWordType)(e.target.value)}>
              <option value="">Semua Jenis</option>
              {WORD_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
            </Select>
          </label>
          <label className="block">
            <span className="block text-sm text-charcoal mb-1.5">Urutkan</span>
            <Select value={sort} onChange={(e) => change(setSort)(e.target.value)}>
              <option value="az">A → Z</option>
              <option value="za">Z → A</option>
              <option value="popular">Populer</option>
              <option value="newest">Terbaru</option>
            </Select>
          </label>
          <Button variant="secondary" icon={RotateCcw} onClick={reset} disabled={!hasFilters} className="w-full !py-3 col-span-2 lg:col-span-1">Reset</Button>
        </div>

        {/* Huruf */}
        <div className="flex flex-nowrap gap-1.5 mb-6 overflow-x-auto pb-1" role="group" aria-label="Filter huruf awal">
          <button onClick={() => change(setLetter)('')} className={`px-4 h-9 shrink-0 rounded-xl text-sm font-bold transition-colors ${!letter ? 'bg-secondary text-charcoal border border-primary/50 shadow-soft' : 'bg-white shadow-soft text-charcoal hover:text-primary'}`}>Semua</button>
          {LETTERS.map((l) => (
            <button key={l} onClick={() => change(setLetter)(letter === l ? '' : l)} className={`w-9 h-9 shrink-0 rounded-xl text-sm font-bold transition-colors ${letter === l ? 'bg-secondary text-primary border border-primary/50 shadow-soft' : 'bg-white shadow-soft text-charcoal hover:text-primary'}`}>{l}</button>
          ))}
        </div>

        {/* Hasil */}
        <div className="flex items-center justify-between mb-4 gap-3">
          <p className="text-sm text-charcoal" aria-live="polite">
            {loading ? 'Mencari…' : <>Menampilkan <strong className="text-charcoal">{data.total}</strong> kosakata{activeCategory && <> dalam <Badge tone="gold">{activeCategory.name}</Badge></>}</>}
          </p>
          <div className="flex gap-1 bg-white shadow-soft rounded-xl p-1">
            <button aria-label="Tampilan kartu" aria-pressed={view === 'grid'} onClick={() => setView('grid')} className={`p-1.5 rounded-lg ${view === 'grid' ? 'bg-secondary text-primary' : 'text-charcoal-muted'}`}><LayoutGrid className="w-4 h-4" /></button>
            <button aria-label="Tampilan daftar" aria-pressed={view === 'list'} onClick={() => setView('list')} className={`p-1.5 rounded-lg ${view === 'list' ? 'bg-secondary text-primary' : 'text-charcoal-muted'}`}><List className="w-4 h-4" /></button>
          </div>
        </div>

        {error ? <ErrorState message={error} onRetry={load} /> : loading && data.words.length === 0 ? <Spinner label="Memuat kosakata…" /> : data.words.length === 0 ? (
          <EmptyState icon={SearchX} title="Kata tidak ditemukan" description="Coba kata kunci lain, ubah filter, atau kembalikan pencarian ke awal." action={<Button variant="outline" icon={RotateCcw} onClick={reset}>Reset filter</Button>} />
        ) : view === 'grid' ? (
          <div className={`stagger grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 transition-opacity ${loading ? 'opacity-60' : ''}`}>
            {data.words.map((w) => <WordCard key={w.id} word={w} onSelect={openWordDetail} />)}
          </div>
        ) : (
          <div className={`bg-white shadow-soft rounded-2xl divide-y divide-line-soft overflow-hidden transition-opacity ${loading ? 'opacity-60' : ''}`}>
            {data.words.map((w) => (
              <div key={w.id} className="flex items-center gap-3 px-4 py-3 hover:bg-secondary/20">
                <button onClick={() => openWordDetail(w)} className="flex-1 min-w-0 text-left">
                  <span className="text-lg font-bold text-primary">{w.local_word}</span>
                  <span className="text-xs text-charcoal-light ml-2">{w.word_type}</span>
                  <p className="text-sm text-charcoal-muted truncate">{w.indonesian_meaning}</p>
                </button>
                {w.dialect_name && <Badge tone="terracotta" className="hidden sm:inline-flex">{shortDialect(w.dialect_name)}</Badge>}
                <AudioPlayer word={w.local_word} audioUrl={w.audio_url} audioType={w.audio_type} compact />
                <button aria-label={isFavorite(w.id) ? 'Hapus dari favorit' : 'Simpan ke favorit'} onClick={() => toggleFavorite(w)} className={`text-xs font-semibold ${isFavorite(w.id) ? 'text-accent' : 'text-charcoal-light hover:text-accent'}`}>{isFavorite(w.id) ? '♥' : '♡'}</button>
              </div>
            ))}
          </div>
        )}

        <Pagination page={page} totalPages={data.totalPages} onChange={(p) => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="mt-8" />
        {!loading && data.total > 0 && <p className="text-center text-xs text-charcoal-light mt-4 flex items-center justify-center gap-1.5"><Library className="w-3.5 h-3.5" /> Hanya kosakata berstatus terverifikasi yang ditampilkan.</p>}
      </div>
    </div>
  );
}
