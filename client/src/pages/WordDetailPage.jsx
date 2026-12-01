import React, { useEffect, useState, useCallback } from 'react';
import { Heart, Share2, Info, BadgeCheck, BookMarked } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import AudioPlayer from '../components/common/AudioPlayer';
import { Badge, Breadcrumb, Button, Card, ErrorState, Spinner } from '../components/ui/ui';
import { ArtImage, HouseIllustration } from '../components/common/Illustrations';
import { getCategoryIcon } from '../lib/icons';
import { cleanPronunciation, shortDialect } from '../lib/format';

function Row({ label, children }) {
  return (
    <div className="grid grid-cols-[110px_1fr] sm:grid-cols-[130px_1fr] gap-3 py-3 border-b border-line-soft last:border-0">
      <dt className="text-sm font-bold text-charcoal">{label}</dt>
      <dd className="text-sm text-charcoal-muted leading-relaxed">{children}</dd>
    </div>
  );
}

export default function WordDetailPage() {
  const { route, navigate, openWordDetail, isFavorite, toggleFavorite, showToast } = useApp();
  const [word, setWord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notFound, setNotFound] = useState(false);

  const load = useCallback(async () => {
    setLoading(true); setError(''); setNotFound(false);
    try {
      const res = await api.getWordById(route.id);
      setWord(res.data);
      document.title = `${res.data.local_word} — KataNusa`;
    } catch (err) {
      if (err.status === 404) setNotFound(true); else setError(err.message);
    } finally { setLoading(false); }
  }, [route.id]);

  useEffect(() => { load(); }, [load]);

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: `${word.local_word} — KataNusa`, text: `${word.local_word}: ${word.indonesian_meaning}`, url });
      else if (navigator.clipboard) { await navigator.clipboard.writeText(url); showToast('Tautan disalin ke papan klip.', 'success'); }
      else showToast('Salin tautan dari bilah alamat browser.', 'info');
    } catch (err) {
      if (err?.name !== 'AbortError') showToast('Tautan tidak dapat dibagikan.', 'error');
    }
  };

  const back = () => (window.history.length > 1 ? window.history.back() : navigate('dictionary'));

  if (loading) return <Spinner className="py-32" label="Memuat detail kata…" />;
  if (notFound) return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <h1 className="text-3xl font-bold text-primary mb-2">Kata tidak ditemukan</h1>
      <p className="text-charcoal-muted mb-6">Kosakata ini tidak ada atau belum diverifikasi.</p>
      <Button onClick={() => navigate('dictionary')}>Kembali ke Kamus</Button>
    </div>
  );
  if (error) return <div className="py-20 px-4"><ErrorState message={error} onRetry={load} /></div>;

  const CatIcon = getCategoryIcon(word.category_icon);
  const fav = isFavorite(word.id);

  return (
    <div className="w-full px-4 sm:px-8 pt-5 pb-12">
      <div className="flex items-center justify-between gap-3 flex-wrap mb-5">
        <Breadcrumb items={[{ label: 'Beranda', onClick: () => navigate('home') }, { label: 'Kamus', onClick: back }, { label: 'Detail' }]} />
        <Button variant={fav ? 'accent' : 'outline'} icon={Heart} onClick={() => toggleFavorite(word)} aria-pressed={fav}>{fav ? 'Tersimpan di Favorit' : 'Tambah ke Favorit'}</Button>
      </div>

      <section className="bg-white rounded-[2rem] shadow-card p-6 sm:p-8">
        <div className="grid md:grid-cols-[260px_1fr] gap-8">
          <div className="rounded-3xl overflow-hidden bg-gradient-banner aspect-[4/5] md:aspect-auto md:min-h-[300px] flex items-center justify-center p-3">
            <ArtImage name="word-detail" alt="" className="w-full h-auto object-cover rounded-2xl">
              <HouseIllustration className="w-full h-auto" />
            </ArtImage>
          </div>
          <div className="min-w-0">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-charcoal break-words">{word.local_word}</h1>
            <div className="flex items-center gap-3 mt-2 text-xl text-charcoal">
              {word.pronunciation && <span>/{cleanPronunciation(word.pronunciation)}/</span>}
              <AudioPlayer word={word.local_word} audioUrl={word.audio_url} audioType={word.audio_type} compact />
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {word.word_type && <Badge tone="green">{word.word_type}</Badge>}
              {word.verification_status === 'verified' && <Badge tone="green" icon={BadgeCheck}>Terverifikasi</Badge>}
            </div>

            <h2 className="text-base font-bold text-charcoal mt-6">Arti</h2>
            <p className="text-lg text-charcoal mt-1">{word.indonesian_meaning}</p>

            {word.example_local && (
              <>
                <h2 className="text-base font-bold text-charcoal mt-6">Contoh Kalimat</h2>
                <p className="text-lg text-charcoal mt-1">“{word.example_local}”</p>
                {word.example_indonesian && <p className="text-sm text-charcoal-muted mt-1">{word.example_indonesian}</p>}
              </>
            )}

            <dl className="mt-6 pt-2 border-t border-line-soft">
              <Row label="Bahasa">{word.language_name}</Row>
              {word.dialect_name && <Row label="Dialek"><Badge tone="terracotta">{shortDialect(word.dialect_name)}</Badge>{word.dialect_description && <span className="block text-xs text-charcoal-light mt-1.5">{word.dialect_description}</span>}</Row>}
              {word.category_name && <Row label="Kategori"><span className="inline-flex items-center gap-1.5 text-primary font-semibold"><CatIcon className="w-4 h-4" />{word.category_name}</span></Row>}
            </dl>
            <Button variant="ghost" icon={Share2} onClick={share} className="mt-3 -ml-3">Bagikan</Button>
          </div>
        </div>
      </section>

      <div className="grid lg:grid-cols-5 gap-5 mt-5">
        <div className="lg:col-span-3 rounded-2xl bg-sand-light border border-sand-dark/60 p-5 flex gap-3 self-start">
          <Info className="w-5 h-5 text-gold-dark flex-shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="font-bold text-charcoal mb-1">Informasi Tambahan</h2>
            <p className="text-sm text-charcoal-muted leading-relaxed">
              Sumber data: {word.source || 'belum dicantumkan'}.{' '}
              {word.audio_type === 'recorded' && word.audio_url ? 'Pelafalan berasal dari rekaman penutur.' : 'Pelafalan memakai suara sintetis browser sebagai perkiraan dan dapat berbeda dari penutur asli.'}
            </p>
          </div>
        </div>
        {word.relatedWords?.length > 0 && (
          <Card className="lg:col-span-2">
            <h2 className="text-lg font-bold text-primary-dark mb-3 flex items-center gap-2"><BookMarked className="w-5 h-5 text-primary" />Kata Terkait</h2>
            <ul className="divide-y divide-line-soft">
              {word.relatedWords.map((r) => (
                <li key={r.id}>
                  <button onClick={() => openWordDetail(r.id)} className="w-full text-left py-3 hover:text-primary transition-colors">
                    <span className="font-bold text-primary-dark">{r.local_word}</span>
                    <span className="block text-xs text-charcoal-muted truncate">{r.indonesian_meaning}</span>
                  </button>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>
    </div>
  );
}
