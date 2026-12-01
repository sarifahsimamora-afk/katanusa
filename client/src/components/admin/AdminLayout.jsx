import React, { useState } from 'react';
import { LayoutDashboard, BookOpen, FolderTree, Globe2, Landmark, FileText, Users, BarChart3, Settings, LogOut, Menu, X, ExternalLink, ChevronDown } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Logo } from '../common/Illustrations';
import { ConfirmDialog } from '../ui/ui';

export const ADMIN_SECTIONS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, title: 'Dashboard', subtitle: 'Selamat datang di panel admin KataNusa!' },
  { id: 'kosakata', label: 'Kelola Kosakata', icon: BookOpen, title: 'Kosakata' },
  { id: 'kategori', label: 'Kelola Kategori', icon: FolderTree, title: 'Kategori' },
  { id: 'bahasa', label: 'Kelola Bahasa', icon: Globe2, title: 'Bahasa Daerah' },
  { id: 'dialek', label: 'Kelola Dialek', icon: Landmark, title: 'Dialek' },
  { id: 'artikel', label: 'Kelola Artikel', icon: FileText, title: 'Artikel Budaya' },
  { id: 'pengguna', label: 'Kelola Pengguna', icon: Users, title: 'Pengguna' },
  { id: 'laporan', label: 'Laporan', icon: BarChart3, title: 'Laporan' },
  { id: 'pengaturan', label: 'Pengaturan', icon: Settings, title: 'Pengaturan' }
];

export default function AdminLayout({ section, children }) {
  const { navigate, showToast } = useApp();
  const { user, logout } = useAuth();
  const [drawer, setDrawer] = useState(false);
  const [confirmOut, setConfirmOut] = useState(false);
  const current = ADMIN_SECTIONS.find((s) => s.id === section) || ADMIN_SECTIONS[0];

  const go = (id) => { navigate('admin', { section: id }); setDrawer(false); };
  const doLogout = () => { logout(); setConfirmOut(false); showToast('Anda telah keluar.', 'info'); navigate('home'); };

  const sidebar = (
    <div className="h-full flex flex-col bg-[#143D34] text-white lg:rounded-3xl overflow-hidden">
      <div className="px-5 py-5 border-b border-white/10"><Logo light subtitle="Admin Panel" /></div>
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Menu admin">
        {ADMIN_SECTIONS.map((s) => (
          <button key={s.id} onClick={() => go(s.id)} aria-current={current.id === s.id ? 'page' : undefined}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${current.id === s.id ? 'bg-white/15 text-white font-semibold' : 'text-secondary/85 hover:bg-white/10 hover:text-white'}`}>
            <s.icon className="w-[18px] h-[18px]" />{s.label}
          </button>
        ))}
        <button onClick={() => setConfirmOut(true)} className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-secondary/85 hover:bg-white/10 hover:text-white">
          <LogOut className="w-[18px] h-[18px]" />Logout
        </button>
      </nav>
      <div className="px-5 py-4 border-t border-white/10 text-[11px] text-secondary/60">KataNusa Admin · v1.1</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-hero lg:grid lg:grid-cols-[274px_1fr]">
      <aside className="hidden lg:block sticky top-0 h-screen p-3">{sidebar}</aside>

      {drawer && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-charcoal/55" onClick={() => setDrawer(false)} />
          <div className="relative w-[270px] max-w-[85%] h-full anim-reveal-left">{sidebar}
            <button onClick={() => setDrawer(false)} aria-label="Tutup menu" className="absolute top-4 right-3 p-2 text-white/80"><X className="w-5 h-5" /></button>
          </div>
        </div>
      )}

      <div className="min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur px-4 sm:px-8 h-20 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button onClick={() => setDrawer(true)} aria-label="Buka menu" className="lg:hidden p-2 -ml-2 rounded-xl hover:bg-secondary/50"><Menu className="w-6 h-6 text-primary" /></button>
            <div className="min-w-0">
              <h1 className="text-2xl font-extrabold text-charcoal leading-tight truncate">{current.title}</h1>
              {current.subtitle && <p className="text-xs text-charcoal-muted hidden sm:block">{current.subtitle}</p>}
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <button onClick={() => navigate('home')} className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal-muted hover:text-primary"><ExternalLink className="w-3.5 h-3.5" />Lihat situs</button>
            <div className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full bg-white shadow-soft">
              <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold" aria-hidden="true">{(user?.name || 'A').charAt(0).toUpperCase()}</span>
              <span className="hidden sm:block leading-tight text-left"><span className="block text-sm font-semibold text-charcoal">{user?.name}</span><span className="block text-[11px] text-charcoal-light">{user?.role}</span></span>
              <ChevronDown className="w-4 h-4 text-charcoal-light hidden sm:block" aria-hidden="true" />
            </div>
          </div>
        </header>
        <main className="flex-1 px-4 sm:px-8 py-6 sm:py-8 w-full">{children}</main>
      </div>

      <ConfirmDialog open={confirmOut} title="Keluar dari Panel Admin?" message="Anda perlu masuk lagi untuk mengelola data." confirmLabel="Keluar" danger={false} onCancel={() => setConfirmOut(false)} onConfirm={doLogout} />
    </div>
  );
}
