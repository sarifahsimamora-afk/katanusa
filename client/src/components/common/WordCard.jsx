import React from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import AudioPlayer from './AudioPlayer';
import { Badge, IconBubble } from '../ui/ui';
import { useApp } from '../../context/AppContext';
import { getCategoryIcon } from '../../lib/icons';
import { shortDialect, STATUS_META } from '../../lib/format';

/* Kartu kosakata: ikon kategori, kata, jenis kata, arti, dan tombol detail. */
export default function WordCard({ word, onSelect }) {
  const { isFavorite, toggleFavorite } = useApp();
  const favorited = isFavorite(word.id);
  const status = STATUS_META[word.verification_status];
  const Icon = getCategoryIcon(word.category_icon);
  const meta = [word.dialect_name && shortDialect(word.dialect_name), word.category_name].filter(Boolean).join(', ');

  return (
    <article className="group bg-white rounded-2xl shadow-soft border border-line/60 p-5 flex flex-col hover:shadow-card transition-shadow duration-200">
      <div className="flex items-start justify-between gap-3">
        <IconBubble icon={Icon} size="lg" tone={Number(word.id) % 4 === 0 ? 'sand' : 'mint'} />
        <button
          type="button"
          onClick={() => toggleFavorite(word)}
          aria-label={favorited ? 'Hapus dari favorit' : 'Simpan ke favorit'}
          aria-pressed={favorited}
          className={`p-1.5 rounded-full transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30 ${favorited ? 'text-accent' : 'text-primary/50 hover:text-accent'}`}
        >
          <Heart className={`w-5 h-5 ${favorited ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex items-start justify-between gap-2 mt-4">
        <div className="min-w-0">
          <h3 className="text-xl font-extrabold text-primary-dark break-words leading-tight">{word.local_word}</h3>
          {word.word_type && <p className="text-sm text-charcoal-light mt-0.5">({word.word_type})</p>}
        </div>
        <AudioPlayer word={word.local_word} audioUrl={word.audio_url} audioType={word.audio_type} compact />
      </div>

      <p className="text-sm text-charcoal leading-relaxed mt-3 line-clamp-3 flex-1">{word.indonesian_meaning}</p>
      {(meta || (status && word.verification_status !== 'verified')) && (
        <p className="text-xs text-charcoal-light mt-3 flex items-center gap-2 flex-wrap">
          {meta}
          {status && word.verification_status !== 'verified' && <Badge tone={status.tone}>{status.label}</Badge>}
        </p>
      )}

      <button
        type="button"
        onClick={() => onSelect?.(word)}
        className="mt-4 w-full inline-flex items-center justify-center gap-1.5 h-11 rounded-xl bg-primary bg-gradient-btn text-white text-sm font-bold shadow-soft hover:brightness-110 transition focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/40"
      >
        Lihat Detail <ArrowRight className="w-4 h-4" />
      </button>
    </article>
  );
}
