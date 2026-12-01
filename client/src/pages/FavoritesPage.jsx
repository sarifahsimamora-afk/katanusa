import React from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import WordCard from '../components/common/WordCard';
import { Button, EmptyState, PageBanner } from '../components/ui/ui';
import { ArtImage, HeartBook } from '../components/common/Illustrations';

export default function FavoritesPage() {
  const { favorites, openWordDetail, navigate } = useApp();
  return (
    <div className="w-full px-4 sm:px-8 pt-5 pb-12">
      <PageBanner
        crumbs={[{ label: 'Beranda', onClick: () => navigate('home') }, { label: 'Favorit' }]}
        title="Koleksi Favorit"
        description={favorites.length ? `${favorites.length} kata tersimpan di perangkat ini.` : 'Daftar kata yang telah kamu simpan sebagai favorit.'}
        action={<Button size="lg" onClick={() => navigate('dictionary')}>Jelajahi Kamus <ArrowRight className="w-4 h-4" /></Button>}
        art={
          <ArtImage name="banner-favorit" className="h-full w-auto max-w-full object-contain object-right-bottom">
            <HeartBook className="h-[92%] w-auto mr-6 md:mr-14 mb-2" />
          </ArtImage>
        }
      />
      <div className="pt-8">
        {favorites.length === 0 ? (
          <EmptyState icon={Heart} title="Belum ada kata favorit" description="Simpan kata favoritmu untuk melihatnya di sini." />
        ) : (
          <div className="stagger grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {favorites.map((w) => <WordCard key={w.id} word={w} onSelect={openWordDetail} />)}
          </div>
        )}
      </div>
    </div>
  );
}
