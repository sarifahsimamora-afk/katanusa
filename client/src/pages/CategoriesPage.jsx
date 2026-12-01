import React, { useEffect, useState, useCallback } from 'react';
import { Library } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { ErrorState, PageBanner, Spinner, EmptyState, IconBubble } from '../components/ui/ui';
import { ArtImage, HouseIllustration } from '../components/common/Illustrations';
import { getCategoryIcon } from '../lib/icons';

export default function CategoriesPage() {
  const { navigate, navigateToDictionary } = useApp();
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try { setCats((await api.getCategories()).data); } catch (e) { setError(e.message); } finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  return (
    <div className="w-full px-4 sm:px-8 pt-5 pb-12">
      <PageBanner
        className="md:min-h-[320px]"
        crumbs={[{ label: 'Beranda', onClick: () => navigate('home') }, { label: 'Kategori' }]}
        title="Kategori Kosakata"
        description="Jelajahi kosakata berdasarkan kategori."
        art={
          <ArtImage name="banner-kategori" alt="Gunungan bermotif pohon kehidupan dengan bunga" className="h-full w-auto max-w-full object-contain object-right p-5 md:pr-14">
            <HouseIllustration className="h-[110%] w-auto -mb-4 mr-2" />
          </ArtImage>
        }
      />
      <div className="pt-8">
        {loading ? <Spinner label="Memuat kategori…" /> : error ? <ErrorState message={error} onRetry={load} /> : cats.length === 0 ? (
          <EmptyState icon={Library} title="Belum ada kategori" description="Kategori akan muncul setelah ditambahkan oleh pengelola." />
        ) : (
          <div className="stagger-pop grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {cats.map((c, i) => {
              const Icon = getCategoryIcon(c.icon);
              return (
                <button key={c.id} onClick={() => navigateToDictionary('', c.slug)}
                  className="text-center bg-white rounded-2xl shadow-soft border border-line/60 p-5 hover:shadow-card transition-shadow focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 flex flex-col items-center">
                  <IconBubble icon={Icon} size="lg" tone={i % 3 === 1 ? 'sand' : 'mint'} />
                  <h3 className="text-base font-bold text-charcoal leading-tight mt-3">{c.name}</h3>
                  <p className="text-xs text-charcoal-muted mt-1">{c.word_count} kata</p>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
