import React from 'react';
import { X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TOAST_STYLES } from '../ui/ui';

export default function Toasts() {
  const { toasts, dismissToast } = useApp();
  if (!toasts.length) return null;
  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto z-[60] flex flex-col gap-2 sm:max-w-sm" aria-live="polite">
      {toasts.map((t) => {
        const s = TOAST_STYLES[t.type] || TOAST_STYLES.info;
        const Icon = s.icon;
        return (
          <div key={t.id} className={`flex items-start gap-3 px-4 py-3 rounded-xl border shadow-elevation anim-toast ${s.cls}`} role="status">
            <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${s.ic}`} />
            <p className="text-sm font-medium leading-snug flex-1">{t.message}</p>
            <button onClick={() => dismissToast(t.id)} aria-label="Tutup notifikasi" className="text-charcoal-light hover:text-charcoal"><X className="w-4 h-4" /></button>
          </div>
        );
      })}
    </div>
  );
}
