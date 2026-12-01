import React, { useState } from 'react';
import { Heart, Menu, X, LogIn, ShieldCheck, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Logo } from './Illustrations';

const LINKS = [
  { id: 'home', label: 'Beranda' },
  { id: 'dictionary', label: 'Kamus' },
  { id: 'categories', label: 'Kategori' },
  { id: 'culture', label: 'Budaya' },
  { id: 'quiz', label: 'Kuis' },
  { id: 'about', label: 'Tentang' }
];

const ring = 'focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/30';

export default function Navbar() {
  const { activeTab, navigate, favorites } = useApp();
  const { isAuthenticated } = useAuth();
  const [open, setOpen] = useState(false);

  const go = (tab) => { navigate(tab); setOpen(false); };
  const current = activeTab === 'word' ? 'dictionary' : activeTab;

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-4 pt-3">
      <div className="w-full rounded-[1.75rem] bg-white/85 backdrop-blur-md shadow-nav border border-white/80">
        <div className="flex items-center justify-between h-[72px] gap-4 px-4 sm:px-8">
          <button onClick={() => go('home')} className={`rounded-xl ${ring}`} aria-label="KataNusa, ke beranda">
            <Logo />
          </button>

          <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi utama">
            {LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                aria-current={current === l.id ? 'page' : undefined}
                className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-colors ${ring} ${
                  current === l.id
                    ? 'bg-secondary text-primary after:absolute after:left-1/2 after:-translate-x-1/2 after:-bottom-[13px] after:h-[3px] after:w-8 after:rounded-full after:bg-primary/60'
                    : 'text-charcoal hover:text-primary hover:bg-secondary-light'
                }`}
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button onClick={() => go('dictionary')} aria-label="Cari kosakata" className={`w-10 h-10 rounded-full bg-white shadow-soft border border-line/70 flex items-center justify-center text-charcoal hover:text-primary ${ring}`}>
              <Search className="w-[18px] h-[18px]" />
            </button>
            <button
              onClick={() => go('favorites')}
              aria-label={`Koleksi favorit (${favorites.length})`}
              className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-colors ${ring} ${current === 'favorites' ? 'bg-secondary text-primary' : 'bg-white shadow-soft border border-line/70 text-charcoal hover:text-accent'}`}
            >
              <Heart className="w-[18px] h-[18px]" />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-accent text-white text-[10px] font-bold flex items-center justify-center">{favorites.length}</span>
              )}
            </button>
            <button onClick={() => go('admin')} className={`inline-flex items-center gap-2 px-6 h-10 rounded-full bg-primary bg-gradient-btn text-white text-sm font-bold shadow-soft hover:brightness-110 transition ${ring}`}>
              {isAuthenticated ? <><ShieldCheck className="w-4 h-4" />Panel Admin</> : 'Masuk'}
            </button>
          </div>

          <div className="flex md:hidden items-center gap-1">
            <button onClick={() => go('dictionary')} aria-label="Cari kosakata" className="p-2.5 rounded-full text-charcoal"><Search className="w-5 h-5" /></button>
            <button onClick={() => go('favorites')} aria-label="Favorit" className="relative p-2.5 rounded-full text-primary">
              <Heart className="w-5 h-5" />
              {favorites.length > 0 && <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-accent text-white text-[9px] font-bold flex items-center justify-center">{favorites.length}</span>}
            </button>
            <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Tutup menu' : 'Buka menu'} className="p-2.5 rounded-full text-charcoal hover:bg-secondary">
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden border-t border-line px-4 pt-3 pb-5 space-y-1 anim-drop-in">
            {LINKS.map((l) => (
              <button key={l.id} onClick={() => go(l.id)} className={`w-full text-left px-4 py-3 rounded-2xl text-base font-semibold ${current === l.id ? 'bg-secondary text-primary' : 'text-charcoal hover:bg-secondary-light'}`}>
                {l.label}
              </button>
            ))}
            <div className="pt-3">
              <button onClick={() => go('admin')} className="w-full inline-flex items-center justify-center gap-2 h-12 rounded-full bg-primary bg-gradient-btn text-white font-bold">
                {isAuthenticated ? <><ShieldCheck className="w-4 h-4" />Panel Admin</> : <><LogIn className="w-4 h-4" />Masuk</>}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
