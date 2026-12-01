import React, { useEffect, useState, useCallback } from 'react';
import { BookOpenText, ScrollText, MessageSquareQuote, ArrowRight, Info, Landmark, Calendar } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { Badge, Button, Card, ErrorState, Modal, PageBanner, SectionTitle, Spinner } from '../components/ui/ui';
import { ArtImage, HouseIllustration, CulturalDivider } from '../components/common/Illustrations';
import ArticleArt from '../components/common/ArticleArt';
import Markdown from '../lib/Markdown';
import WordCard from '../components/common/WordCard';
import { formatDate } from '../lib/format';

export default function CulturePage() {
  const { navigate, openWordDetail, navigateToDictionary } = useApp();
  const [articles, setArticles] = useState([]);
  const [had, setHad] = useState(null);
  const [sesikun, setSesikun] = useState([]);
  const [cultureWords, setCultureWords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const [loadingArticle, setLoadingArticle] = useState(false);

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const [a, h, s, w] = await Promise.all([
        api.getCultureArticles(), api.getHadLampung(), api.getSesikun(),
        api.getWords({ category: 'budaya-tradisi', limit: 8, sort: 'popular' })
      ]);
      setArticles(a.data); setHad(h.data); setSesikun(s.data); setCultureWords(w.data);
    } catch (err) { setError(err.message); } finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const openArticle = async (slug) => {
    setLoadingArticle(true);
    try { setSelected((await api.getCultureArticle(slug)).data); }
    catch (err) { setError(err.message); }
    finally { setLoadingArticle(false); }
  };

  const aksaraArticle = articles.find((a) => a.slug.includes('aksara'));

  if (loading) return <Spinner className="py-32" label="Memuat konten budaya…" />;
  if (error && !articles.length) return <div className="py-20 px-4"><ErrorState message={error} onRetry={load} /></div>;

  return (
    <div>
      <div className="w-full px-4 sm:px-8 pt-5">
        <PageBanner
          className="md:min-h-[340px]"
          crumbs={[{ label: 'Beranda', onClick: () => navigate('home') }, { label: 'Budaya' }]}
          title="Budaya & Aksara"
          description="Kenali kekayaan budaya dan aksara dari berbagai daerah di Indonesia."
          action={<Button size="lg" onClick={() => document.getElementById('artikel')?.scrollIntoView({ behavior: 'smooth' })}>Jelajahi Budaya <ArrowRight className="w-4 h-4" /></Button>}
          art={
            <ArtImage name="banner-budaya" alt="Masyarakat Indonesia dalam busana adat" className="w-full h-full object-contain object-right-bottom p-3">
              <HouseIllustration className="h-[105%] w-auto -mb-3 mr-4" />
            </ArtImage>
          }
        />
      </div>

      <div className="w-full px-4 sm:px-8">
        {/* ARTIKEL */}
        <section id="artikel" className="pt-12">
          <SectionTitle title="Artikel Terbaru" subtitle="Bacaan tentang bahasa, aksara, falsafah, dan sastra tutur Lampung." />
          {articles.length === 0 ? <p className="text-sm text-charcoal-muted">Belum ada artikel.</p> : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {articles.map((a) => (
                <button key={a.id} onClick={() => openArticle(a.slug)} className="group text-left bg-white rounded-2xl overflow-hidden shadow-soft border border-line/60 hover:shadow-card transition-shadow focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 flex flex-col">
                  <div className="h-40 relative overflow-hidden bg-secondary">
                    <ArtImage name={`artikel/${a.slug}`} exts={['png', 'jpg', 'jpeg', 'webp']} alt={a.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                      <ArticleArt title={a.title} slug={a.slug} className="absolute inset-0 w-full h-full group-hover:scale-105 transition-transform duration-500" />
                    </ArtImage>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <Badge tone="gold" className="self-start mb-2">{a.category}</Badge>
                    <h3 className="text-lg font-bold text-primary-dark leading-snug mb-1.5">{a.title}</h3>
                    <p className="text-sm text-charcoal-muted leading-relaxed line-clamp-3 flex-1">{a.summary}</p>
                    <span className="mt-4 text-sm font-bold text-primary inline-flex items-center gap-1">Baca artikel <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* AKSARA */}
        {had && (
          <section className="pt-20">
            <SectionTitle title="Mengenal Huruf Had Lampung" subtitle={had.description} />
            <div className="grid lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2">
                <h3 className="text-xl font-bold text-primary mb-4 flex items-center gap-2"><ScrollText className="w-5 h-5 text-accent" />Kelabai Surat (Huruf Induk)</h3>
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
                  {had.kelabai_surat.map((k) => (
                    <div key={k.letter} className="rounded-xl bg-secondary/40 border border-secondary py-3 text-center">
                      <div className="text-2xl font-bold text-primary leading-none">{k.letter}</div>
                      <div className="font-mono text-[11px] text-charcoal-light mt-1">{k.phoneme}</div>
                    </div>
                  ))}
                </div>
              </Card>
              <Card>
                <h3 className="text-xl font-bold text-primary mb-4">Anak Surat</h3>
                <ul className="space-y-3">
                  {had.anak_surat.map((a) => (
                    <li key={a.name} className="text-sm">
                      <span className="font-semibold text-charcoal">{a.name}</span>
                      <span className="block text-xs text-charcoal-muted">{a.position} — {a.function}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
            {had.note && (
              <p className="mt-4 text-xs text-charcoal-muted flex gap-2 bg-[#F5E5C4]/70 border border-[#E6D2A2] rounded-xl p-3"><Info className="w-4 h-4 text-gold-dark flex-shrink-0 mt-0.5" />{had.note}</p>
            )}
          </section>
        )}

        {/* KOSAKATA BUDAYA */}
        {cultureWords.length > 0 && (
          <section className="pt-20">
            <SectionTitle title="Kosakata Budaya & Tradisi" subtitle="Istilah adat, rumah, busana, dan tradisi dari kamus."
              action={<Button variant="outline" size="sm" onClick={() => navigateToDictionary('', 'budaya-tradisi')}>Lihat semua</Button>} />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {cultureWords.slice(0, 4).map((w) => <WordCard key={w.id} word={w} onSelect={openWordDetail} />)}
            </div>
          </section>
        )}

        {/* SESIKUN */}
        {sesikun.length > 0 && (
          <section className="pt-20 pb-6">
            <SectionTitle title="Sesikun & Pepatah" subtitle="Ungkapan kiasan penuh nasihat dalam tradisi tutur." />
            <div className="grid md:grid-cols-2 gap-5">
              {sesikun.map((s, i) => (
                <Card key={i}>
                  <MessageSquareQuote className="w-6 h-6 text-gold mb-2" aria-hidden="true" />
                  <p className="text-lg italic text-primary leading-snug">“{s.local_proverb}”</p>
                  <p className="text-sm text-charcoal mt-2">{s.indonesian_meaning}</p>
                  <p className="text-xs text-charcoal-muted mt-2"><strong>Nilai:</strong> {s.moral_value}</p>
                </Card>
              ))}
            </div>
            <p className="mt-4 text-xs text-charcoal-muted flex gap-2"><Info className="w-4 h-4 flex-shrink-0 mt-0.5 text-gold-dark" />Teks sesikun ini belum diverifikasi terhadap sumber tertulis dan masih menunggu kurasi penutur/ahli budaya.</p>
          </section>
        )}
        <CulturalDivider className="my-10" />
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.title} size="lg"
        subtitle={selected ? `${selected.category} · ${formatDate(selected.created_at)}` : ''}
        footer={<Button variant="outline" onClick={() => setSelected(null)}>Tutup</Button>}>
        {selected && (
          <div>
            {selected.summary && <p className="text-base text-charcoal font-medium leading-relaxed mb-4 pb-4 border-b border-line-soft">{selected.summary}</p>}
            <Markdown text={selected.content} />
            {selected.reference && (
              <p className="mt-6 pt-4 border-t border-line-soft text-xs text-charcoal-muted flex items-start gap-1.5">
                <BookOpenText className="w-4 h-4 flex-shrink-0" /> Rujukan tercantum: {selected.reference}
              </p>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
