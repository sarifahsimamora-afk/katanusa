import React, { useEffect, useState, useRef } from 'react';
import { Search, BookOpen, Globe2, Landmark, Users, Gamepad2, Heart, Library, Sprout, ArrowRight, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { ArtImage, HeroScene, HillsWave, SigerIcon } from '../components/common/Illustrations';
import AudioPlayer from '../components/common/AudioPlayer';
import WordCard from '../components/common/WordCard';
import { Button, IconBubble, SectionTitle, Spinner } from '../components/ui/ui';
import { formatNumber, shortDialect, cleanPronunciation } from '../lib/format';

const BENEFITS = [
  { icon: BookOpen, title: 'Kamus Lengkap', text: 'Kosakata dari berbagai bahasa daerah, lengkap dengan arti dan contoh kalimat.' },
  { icon: Sprout, title: 'Budaya & Aksara', text: 'Kenali budaya dan aksara daerah dari seluruh nusantara.' },
  { icon: Gamepad2, title: 'Kuis Seru', text: 'Uji pengetahuanmu dengan lima mode soal yang berbeda.' },
  { icon: Heart, title: 'Simpan Favorit', text: 'Kumpulkan kata yang ingin kamu hafalkan dalam satu tempat.' },
];

const PINS = [
  { name: 'Lampung', x: 22, y: 60, big: false },
  { name: 'Sunda', x: 38, y: 40, big: false },
  { name: 'Jawa', x: 54, y: 52, big: true },
  { name: 'Bali', x: 70, y: 68, big: false },
  { name: 'Papua', x: 86, y: 36, big: false },
];

// Kartu yang sedikit miring mengikuti posisi kursor (CSS 3D, tanpa library)
function TiltCard({ children, className = '' }) {
  const ref = useRef(null);
  const onMove = (e) => {
    if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 10).toFixed(2)}deg)`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = ''; };
  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={`tilt-card ${className}`}>
      {children}
    </div>
  );
}

function NusantaraShowcase() {
  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-white/80 shadow-soft border border-white p-6 sm:p-10 lg:p-12">
      <div className="relative">
        <svg className="absolute -top-3 -left-2 w-8 h-8 text-primary/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l-2-2M12 3v-1M18 6l2-2M4 12H2M6 18l-2 2" />
        </svg>
        <h3 className="text-3xl sm:text-4xl font-extrabold text-charcoal pl-6">Kenapa Pakai KataNusa?</h3>
        <p className="text-charcoal/70 mt-2 pl-6">Semua yang kamu butuhkan untuk mengenal bahasa daerah, dalam satu tempat.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
        {BENEFITS.map(({ icon: Icon, title, text }, i) => (
          <div key={title} className="stagger-pop">
            <TiltCard className="h-full rounded-3xl bg-white p-6 border border-line">
              <div className="w-11 h-11 rounded-2xl bg-secondary text-primary flex items-center justify-center anim-float" style={{ animationDelay: `${-i * 0.9}s` }}>
                <Icon size={20} />
              </div>
              <h4 className="mt-4 font-bold text-charcoal">{title}</h4>
              <p className="mt-1.5 text-sm text-charcoal/70 leading-relaxed">{text}</p>
            </TiltCard>
          </div>
        ))}
      </div>

      <div className="relative mt-10 h-72 sm:h-80" style={{ perspective: '1200px' }}>
        <div className="map-plane absolute inset-0 rounded-3xl" style={{
          backgroundImage: 'radial-gradient(circle, rgba(15,74,58,0.22) 1.4px, transparent 1.7px)',
          backgroundSize: '14px 14px',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 55%, transparent 100%)',
          maskImage: 'radial-gradient(ellipse at center, black 55%, transparent 100%)',
        }}>
          <div className="stagger-pop absolute inset-0">
            {PINS.map((p, i) => (
              <div key={p.name} className="absolute" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
                <div className="-translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className={`${p.big ? 'w-20 h-20' : 'w-12 h-12'} rounded-full bg-white shadow-soft ring-4 ring-white flex items-center justify-center text-primary anim-float`} style={{ animationDelay: `${-i * 0.7}s` }}>
                    <MapPin size={p.big ? 26 : 18} />
                  </div>
                  <span className="mt-2 text-xs font-bold text-charcoal bg-white/90 rounded-full px-2.5 py-0.5 shadow-soft">{p.name}</span>
                  <span className="mt-1 h-2 w-2 rounded-full" style={{ backgroundColor: '#E8833A' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroSearch() {
  const { navigateToDictionary, openWordDetail } = useApp();
  const [q, setQ] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [open, setOpen] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    if (q.trim().length < 1) { setSuggestions([]); return undefined; }
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      try {
        const res = await api.getSuggestions(q.trim(), ctrl.signal);
        setSuggestions(res.suggestions || []);
      } catch { /* abaikan: saran bersifat tambahan */ }
    }, 220);
    return () => { clearTimeout(t); ctrl.abort(); };
  }, [q]);

  useEffect(() => {
    const close = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const submit = (e) => { e.preventDefault(); setOpen(false); navigateToDictionary(q.trim()); };

  return (
    <div ref={box} className="relative max-w-xl">
      <form onSubmit={submit} className="flex items-center bg-white rounded-full shadow-card pl-3 pr-2 py-2 focus-within:ring-4 focus-within:ring-primary/20 transition-all">
        <Search className="w-5 h-5 text-charcoal-light ml-3 flex-shrink-0" aria-hidden="true" />
        <input
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          placeholder="Cari kata atau arti…"
          aria-label="Cari kosakata"
          className="flex-1 min-w-0 bg-transparent px-3 py-3 text-sm sm:text-base text-charcoal placeholder-charcoal-light focus:outline-none"
        />
        <button type="submit" aria-label="Cari" className="w-12 h-12 rounded-xl bg-primary bg-gradient-btn text-white flex items-center justify-center hover:brightness-110 transition focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/40">
          <Search className="w-5 h-5" />
        </button>
      </form>
      {open && suggestions.length > 0 && (
        <ul className="absolute z-20 left-0 right-0 mt-2 bg-white rounded-2xl shadow-elevation overflow-hidden" role="listbox">
          {suggestions.map((s) => (
            <li key={s.id}>
              <button type="button" onClick={() => { setOpen(false); openWordDetail(s.id); }} className="w-full text-left px-4 py-3 hover:bg-secondary/40 flex items-baseline justify-between gap-3 border-b last:border-0 border-line-soft">
                <span className="font-bold text-primary-dark">{s.local_word}</span>
                <span className="text-xs text-charcoal-muted truncate">{s.indonesian_meaning}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function HomePage() {
  const { navigate, openWordDetail, navigateToDictionary } = useApp();
  const [stats, setStats] = useState(null);
  const [wotd, setWotd] = useState(null);
  const [popular, setPopular] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [s, w, p] = await Promise.all([api.getPublicStats(), api.getWordOfTheDay(), api.getPopularWords(8)]);
        if (cancelled) return;
        setStats(s.stats); setWotd(w.data); setPopular(p.data || []);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const statItems = stats && [
    { icon: BookOpen, value: stats.words, label: 'Kosakata' },
    { icon: Globe2, value: stats.languages, label: 'Bahasa Daerah' },
    { icon: Landmark, value: stats.dialects, label: 'Dialek' },
    { icon: Users, value: stats.users, label: 'Pengguna' }
  ];

  const features = [
    { icon: Library, title: 'Kamus Digital', desc: 'Cari arti kata dari berbagai bahasa daerah', tab: 'dictionary' },
    { icon: Sprout, title: 'Budaya & Aksara', desc: 'Kenali budaya dan aksara daerah', tab: 'culture' },
    { icon: Gamepad2, title: 'Kuis Interaktif', desc: 'Uji pengetahuanmu tentang bahasa daerah', tab: 'quiz' },
    { icon: Heart, title: 'Koleksi Favorit', desc: 'Simpan kata favoritmu', tab: 'favorites' }
  ];

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="relative w-full px-4 sm:px-8 pt-10 lg:pt-14 grid lg:grid-cols-2 gap-6 items-center">
          <div className="pb-6 anim-reveal-left">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sand text-xs font-semibold text-charcoal">
              <SigerIcon className="w-4 h-4 text-gold-dark" /> Kamus Digital Bahasa Daerah Indonesia
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.1] text-primary-dark">
              Lestarikan Bahasa Daerah, Jaga Budaya Nusantara
            </h1>
            <p className="mt-5 text-base sm:text-lg text-charcoal leading-relaxed max-w-lg">
              Temukan makna kata, pelajari budaya, dan kenali keanekaragaman bahasa daerah Indonesia <span className="text-charcoal-muted">dalam satu platform.</span>
            </p>
            <div className="mt-7"><HeroSearch /></div>
            <div className="flex flex-wrap items-center gap-2 mt-5">
              <span className="text-sm font-medium text-charcoal mr-1">Kata populer:</span>
              {['Tabik pun', 'Lamban', 'Siger', 'Nemui nyimah'].map((t) => (
                <button key={t} onClick={() => navigateToDictionary(t)} className="px-3.5 py-1 rounded-full bg-sand-light shadow-soft text-xs font-semibold text-charcoal hover:text-primary transition-colors">{t}</button>
              ))}
            </div>
          </div>
          <div className="relative hidden lg:block self-end anim-reveal-right">
            <ArtImage name="hero-home" alt="Rumah adat di kaki gunung" className="w-full max-w-[640px] ml-auto hero-art">
              <HeroScene className="w-full max-w-[640px] ml-auto" />
            </ArtImage>
          </div>
        </div>

        {/* 4 fitur utama, ikon menempel di sudut kartu */}
        <div className="relative z-10 w-full px-4 sm:px-8 pt-8 pb-24 sm:pb-28">
          <div className="stagger grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 mt-4">
            {features.map((f) => (
              <button key={f.tab} onClick={() => navigate(f.tab)} className="relative text-left bg-white/80 backdrop-blur-sm rounded-3xl shadow-soft px-5 sm:px-7 pt-12 pb-6 hover:shadow-card transition-shadow focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/30">
                <IconBubble icon={f.icon} tone="mint" size="lg" className="absolute -top-6 left-5 sm:left-7 !w-16 !h-16 shadow-card ring-4 ring-white" />
                <h3 className="text-base font-bold text-primary-dark">{f.title}</h3>
                <p className="text-sm text-charcoal-muted leading-relaxed mt-1">{f.desc}</p>
              </button>
            ))}
          </div>
        </div>
        <HillsWave className="absolute bottom-0 left-0 h-16 sm:h-24 pointer-events-none" />
      </section>

      <div className="w-full px-4 sm:px-8">
        {error && <p className="mt-10 text-sm text-rose-800 bg-rose-50 border border-rose-200 rounded-2xl p-4" role="alert">{error}</p>}

        {/* STATISTIK */}
        <section className="pt-12" aria-label="Isi KataNusa">
          {loading ? <Spinner className="py-6" label="Memuat statistik…" /> : statItems && (
            <div className="stagger-pop grid grid-cols-2 lg:grid-cols-4 gap-4">
              {statItems.map((s) => (
                <div key={s.label} className="flex items-center gap-4 bg-white rounded-2xl shadow-soft border border-line/60 px-5 py-4">
                  <IconBubble icon={s.icon} size="md" />
                  <div>
                    <p className="text-2xl font-extrabold text-charcoal leading-none">{formatNumber(s.value)}</p>
                    <p className="text-sm text-charcoal-muted mt-1">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* KATA HARI INI */}
        <section className="pt-14" aria-label="Kenapa KataNusa">
          <NusantaraShowcase />
        </section>

        <section className="pt-14">
          <SectionTitle title="Kata Hari Ini" subtitle="Satu kata baru setiap hari untuk dipelajari." />
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-banner p-6 sm:p-10 anim-reveal-up">
            {wotd ? (
              <div className="relative grid md:grid-cols-5 gap-6 md:gap-10 items-center">
                <div className="md:col-span-2">
                  <h3 className="text-4xl sm:text-5xl font-extrabold text-primary-dark break-words leading-tight">{wotd.local_word}</h3>
                  <p className="mt-2 text-charcoal-muted">
                    {wotd.pronunciation && <span>/{cleanPronunciation(wotd.pronunciation)}/</span>}
                    {wotd.word_type && <span className="ml-2">({wotd.word_type})</span>}
                    {wotd.dialect_name && <span className="ml-2">{shortDialect(wotd.dialect_name)}</span>}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 mt-5">
                    <div className="bg-white rounded-full shadow-soft"><AudioPlayer word={wotd.local_word} audioUrl={wotd.audio_url} audioType={wotd.audio_type} showLabel={false} /></div>
                    <Button size="md" onClick={() => openWordDetail(wotd)}>Lihat Detail <ArrowRight className="w-4 h-4" /></Button>
                  </div>
                </div>
                <div className="md:col-span-3 space-y-4">
                  <div>
                    <p className="text-sm font-bold text-charcoal">Arti</p>
                    <p className="text-lg text-charcoal mt-0.5">{wotd.indonesian_meaning}</p>
                  </div>
                  {wotd.example_local && (
                    <div>
                      <p className="text-sm font-bold text-charcoal">Contoh Kalimat</p>
                      <p className="text-charcoal mt-0.5">“{wotd.example_local}”</p>
                      {wotd.example_indonesian && <p className="text-sm text-charcoal-muted mt-0.5">{wotd.example_indonesian}</p>}
                    </div>
                  )}
                </div>
              </div>
            ) : loading ? <Spinner className="py-8" /> : <p className="text-sm text-charcoal-muted">Belum ada kosakata terverifikasi.</p>}
          </div>
        </section>

        {/* KATA POPULER */}
        <section className="pt-14">
          <SectionTitle
            title="Kata Populer"
            subtitle="Kosakata yang sering dipelajari."
            action={<button onClick={() => navigate('dictionary')} className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-primary-hover">Lihat Semua <ArrowRight className="w-4 h-4" /></button>}
          />
          {loading ? <Spinner /> : popular.length ? (
            <div className="stagger grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {popular.slice(0, 8).map((w) => <WordCard key={w.id} word={w} onSelect={openWordDetail} />)}
            </div>
          ) : <p className="text-sm text-charcoal-muted bg-white rounded-2xl shadow-soft p-8 text-center">Belum ada kata populer.</p>}
        </section>
      </div>
    </div>
  );
}
