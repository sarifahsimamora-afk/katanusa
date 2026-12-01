import React, { useEffect, useState } from 'react';
import { Target, ShieldCheck, Volume2, Layers, BookOpen, Globe2, Landmark, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { Button, Card, PageHeader } from '../components/ui/ui';
import { OrnamentCorner, SigerIcon } from '../components/common/Illustrations';
import { formatNumber } from '../lib/format';

export default function AboutPage() {
  const { navigate } = useApp();
  const [stats, setStats] = useState(null);
  useEffect(() => { api.getPublicStats().then((r) => setStats(r.stats)).catch(() => {}); }, []);

  const points = [
    { icon: Target, title: 'Tujuan', text: 'Mendokumentasikan dan memudahkan pembelajaran bahasa daerah Indonesia, dimulai dari Bahasa Lampung (Dialek Api dan Nyo).' },
    { icon: ShieldCheck, title: 'Kurasi Data', text: 'Setiap kosakata memiliki status Draf, Menunggu Verifikasi, atau Terverifikasi. Situs publik hanya menampilkan yang terverifikasi.' },
    { icon: Volume2, title: 'Pelafalan', text: 'Pelafalan memakai rekaman penutur jika tersedia; jika tidak, suara sintetis browser dipakai sebagai perkiraan dan diberi label yang jelas.' },
    { icon: Layers, title: 'Modular', text: 'Struktur data mendukung banyak bahasa dan dialek, sehingga dapat diperluas ke bahasa daerah lainnya.' }
  ];
  const items = stats && [
    { icon: BookOpen, v: stats.words, l: 'Kosakata terverifikasi' }, { icon: Globe2, v: stats.languages, l: 'Bahasa aktif' },
    { icon: Landmark, v: stats.dialects, l: 'Dialek' }, { icon: Users, v: stats.users, l: 'Pengguna terdaftar' }
  ];

  return (
    <div className="relative overflow-hidden">
      <OrnamentCorner className="absolute top-0 right-0 w-56 opacity-60 rotate-180 hidden md:block" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-24">
        <PageHeader title="Tentang KataNusa" description="Media pembelajaran, pelestarian, dan kebanggaan bahasa daerah Indonesia." />
        <div className="grid sm:grid-cols-2 gap-5 mb-8">
          {points.map((p) => (
            <Card key={p.title}>
              <div className="w-11 h-11 rounded-xl bg-secondary/60 text-primary flex items-center justify-center mb-3"><p.icon className="w-5 h-5" /></div>
              <h2 className="text-lg font-bold text-primary mb-1">{p.title}</h2>
              <p className="text-sm text-charcoal-muted leading-relaxed">{p.text}</p>
            </Card>
          ))}
        </div>
        {items && (
          <Card className="mb-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              {items.map((i) => (
                <div key={i.l}><i.icon className="w-6 h-6 text-accent mx-auto mb-1" /><div className="text-2xl font-bold text-charcoal">{formatNumber(i.v)}</div><div className="text-xs text-charcoal-muted">{i.l}</div></div>
              ))}
            </div>
          </Card>
        )}
        <div className="rounded-2xl bg-primary text-white p-8 text-center relative overflow-hidden">
          <SigerIcon className="absolute -right-8 -bottom-8 w-44 h-44 text-white/5" />
          <p className="text-xl sm:text-2xl italic mb-5 relative">Media pembelajaran, pelestarian, dan kebanggaan bahasa daerah Indonesia.</p>
          <Button variant="light" onClick={() => navigate('dictionary')}>Mulai Menjelajah</Button>
        </div>
        <p className="text-xs text-charcoal-light text-center mt-6">Data kosakata masih dalam proses kurasi. Jika menemukan kekeliruan, laporkan kepada pengelola agar dapat diperbaiki.</p>
      </div>
    </div>
  );
}
