import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Volume2, Play, Pause, RotateCcw, Sparkles } from 'lucide-react';

/*
 * Pemutar pelafalan.
 *  - Jika ada rekaman (audioUrl) -> diputar.
 *  - Jika tidak / gagal -> suara sintetis browser (speechSynthesis), diberi label jelas.
 */
export default function AudioPlayer({ word, audioUrl, audioType = 'synthetic', compact = false, showLabel = true, label = 'Dengarkan' }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const audioRef = useRef(null);
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;

  const stopAll = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (synth && synth.speaking) synth.cancel();
    setIsPlaying(false);
  }, [synth]);

  // Reset saat kata/URL berubah & bersihkan saat unmount
  useEffect(() => {
    audioRef.current = null;
    setIsPlaying(false);
    setHasError(false);
    return () => {
      if (audioRef.current) audioRef.current.pause();
      if (synth && synth.speaking) synth.cancel();
    };
  }, [audioUrl, word, synth]);

  const speak = useCallback(() => {
    if (!synth || typeof SpeechSynthesisUtterance === 'undefined') {
      setHasError(true);
      return;
    }
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(word || '');
    const voice = synth.getVoices().find((v) => /^(id|ms)([-_]|$)/i.test(v.lang));
    if (voice) utterance.voice = voice;
    utterance.lang = 'id-ID';
    utterance.rate = 0.88;
    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => { setIsPlaying(false); setHasError(true); };
    synth.speak(utterance);
  }, [synth, word]);

  const play = () => {
    if (isPlaying) { stopAll(); return; }
    setHasError(false);
    if (audioUrl) {
      if (!audioRef.current) {
        const a = new Audio(audioUrl);
        a.onended = () => setIsPlaying(false);
        a.onerror = () => { setIsPlaying(false); speak(); };
        audioRef.current = a;
      }
      setIsPlaying(true);
      audioRef.current.play().catch(() => { setIsPlaying(false); speak(); });
      return;
    }
    speak();
  };

  const replay = () => { stopAll(); setTimeout(play, 80); };

  if (compact) {
    return (
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); play(); }}
        title={isPlaying ? 'Hentikan audio' : `Dengarkan pelafalan "${word}"`}
        aria-label={isPlaying ? 'Hentikan audio' : `Dengarkan pelafalan ${word}`}
        className={`w-9 h-9 rounded-full transition-all flex items-center justify-center flex-shrink-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 ${
          isPlaying ? 'bg-accent text-white shadow-md ring-2 ring-accent/30' : 'bg-secondary/60 text-primary hover:bg-primary hover:text-white'
        } ${hasError ? 'opacity-60' : ''}`}
      >
        {isPlaying ? (
          <span className="flex items-center gap-[2px] h-4">
            <span className="w-[3px] bg-white rounded-full animate-wave-1" />
            <span className="w-[3px] bg-white rounded-full animate-wave-2" />
            <span className="w-[3px] bg-white rounded-full animate-wave-3" />
          </span>
        ) : (
          <Volume2 className="w-4 h-4" />
        )}
      </button>
    );
  }

  return (
    <div className="inline-flex flex-col gap-1.5">
      <div className="inline-flex items-center gap-2 p-1.5 pr-4 bg-secondary/40 border border-secondary rounded-full shadow-sm">
        <button
          type="button"
          onClick={play}
          aria-label={isPlaying ? 'Hentikan audio' : `Putar pelafalan ${word}`}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 ${
            isPlaying ? 'bg-accent text-white shadow-md' : 'bg-primary text-white hover:bg-primary-hover shadow-sm'
          }`}
        >
          {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
        </button>
        <span className="text-sm font-semibold text-primary">
          {isPlaying ? (
            <span className="flex items-center gap-1 h-5">
              <span className="w-1 bg-primary rounded-full animate-wave-1" />
              <span className="w-1 bg-accent rounded-full animate-wave-2" />
              <span className="w-1 bg-primary rounded-full animate-wave-3" />
              <span className="w-1 bg-gold rounded-full animate-wave-4" />
              <span className="ml-1 text-xs">Memutar…</span>
            </span>
          ) : (
            label
          )}
        </span>
        {isPlaying && (
          <button type="button" onClick={replay} aria-label="Putar ulang" className="p-1 rounded-full text-charcoal-muted hover:text-primary hover:bg-secondary">
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {hasError && <span className="text-[11px] text-rose-600">Audio tidak dapat diputar di perangkat ini.</span>}
      {showLabel && !hasError && (
        <span className="flex items-center gap-1 text-[11px] text-charcoal-light">
          {audioType === 'recorded' && audioUrl ? (
            <><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /><span className="text-emerald-800 font-medium">Rekaman penutur</span></>
          ) : (
            <><Sparkles className="w-3 h-3 text-gold" />Suara sintetis (perkiraan pelafalan)</>
          )}
        </span>
      )}
    </div>
  );
}
