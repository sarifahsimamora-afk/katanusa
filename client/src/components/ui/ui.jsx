import React, { useEffect } from 'react';
import { Loader2, X, AlertTriangle, SearchX, ChevronLeft, ChevronRight, CheckCircle2, Info, AlertCircle } from 'lucide-react';

/* ---------- Tombol ---------- */
const BTN_VARIANTS = {
  primary: 'bg-primary bg-gradient-btn text-white hover:brightness-110 shadow-soft focus-visible:ring-primary/40',
  accent: 'bg-accent text-white hover:bg-accent-hover shadow-soft focus-visible:ring-accent/40',
  secondary: 'bg-secondary text-primary hover:bg-secondary-dark/60 focus-visible:ring-primary/30',
  outline: 'bg-white border border-line text-charcoal shadow-soft hover:border-primary/40 hover:text-primary focus-visible:ring-primary/30',
  ghost: 'text-charcoal-muted hover:bg-secondary hover:text-primary focus-visible:ring-primary/30',
  danger: 'bg-rose-600 text-white hover:bg-rose-700 shadow-soft focus-visible:ring-rose-400/40',
  light: 'bg-white text-primary hover:bg-secondary-light shadow-soft focus-visible:ring-white/50'
};
const BTN_SIZES = {
  sm: 'px-3.5 py-1.5 text-xs gap-1.5 rounded-lg',
  md: 'px-4 py-2.5 text-sm gap-2 rounded-xl',
  lg: 'px-6 py-3.5 text-base gap-2 rounded-xl'
};

export function Button({ variant = 'primary', size = 'md', loading = false, disabled, icon: Icon, className = '', children, type = 'button', ...rest }) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-4 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] ${BTN_VARIANTS[variant]} ${BTN_SIZES[size]} ${className}`}
      {...rest}
    >
      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : Icon ? <Icon className="w-4 h-4" /> : null}
      {children}
    </button>
  );
}

export function IconButton({ label, className = '', children, ...rest }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`inline-flex items-center justify-center w-9 h-9 rounded-xl text-charcoal-muted hover:bg-secondary/60 hover:text-primary transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

/* ---------- Kartu & label ---------- */
export function Card({ className = '', padded = true, hover = false, children, ...rest }) {
  return (
    <div
      className={`bg-white border border-line/70 rounded-2xl shadow-soft ${padded ? 'p-5 sm:p-6' : ''} ${hover ? 'transition-shadow duration-200 hover:shadow-card' : ''} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

const BADGE_TONES = {
  green: 'bg-secondary text-primary border-transparent',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
  gray: 'bg-gray-100 text-gray-700 border-gray-200',
  sage: 'bg-secondary text-primary border-transparent',
  terracotta: 'bg-sand text-gold-dark border-transparent',
  gold: 'bg-sand text-gold-dark border-transparent',
  rose: 'bg-rose-50 text-rose-800 border-rose-200'
};
export function Badge({ tone = 'sage', className = '', icon: Icon, children }) {
  return (
    <span className={`inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-xs font-semibold border whitespace-nowrap ${BADGE_TONES[tone]} ${className}`}>
      {Icon && <Icon className="w-3 h-3" />}
      {children}
    </span>
  );
}

export function Spinner({ label = 'Memuat...', className = 'py-16' }) {
  return (
    <div className={`text-center ${className}`} role="status" aria-live="polite">
      <div className="w-10 h-10 border-4 border-secondary border-t-primary rounded-full animate-spin mx-auto mb-3" />
      <p className="text-sm font-medium text-charcoal-muted">{label}</p>
    </div>
  );
}

export function EmptyState({ icon: Icon = SearchX, title, description, action, className = '' }) {
  return (
    <div className={`py-14 px-6 text-center max-w-xl mx-auto ${className}`}>
      <div className="w-16 h-16 flex items-center justify-center text-charcoal-light mx-auto mb-3">
        <Icon className="w-14 h-14" strokeWidth={1.2} />
      </div>
      <h3 className="text-base font-bold text-charcoal mb-1.5">{title}</h3>
      {description && <p className="text-sm text-charcoal-muted leading-relaxed mb-5">{description}</p>}
      {action}
    </div>
  );
}

export function ErrorState({ message, onRetry, className = '' }) {
  return (
    <div className={`py-12 px-6 text-center bg-rose-50/60 rounded-xl border border-rose-200 max-w-xl mx-auto ${className}`} role="alert">
      <div className="w-14 h-14 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 mx-auto mb-3">
        <AlertTriangle className="w-7 h-7" />
      </div>
      <h3 className="text-lg font-bold text-rose-900 mb-1">Terjadi kendala</h3>
      <p className="text-sm text-rose-800/90 mb-4">{message || 'Data tidak dapat dimuat.'}</p>
      {onRetry && <Button variant="outline" size="sm" onClick={onRetry}>Coba lagi</Button>}
    </div>
  );
}

/* ---------- Form ---------- */
const inputCls =
  'w-full px-4 py-3 rounded-xl bg-white border border-line shadow-soft text-sm text-charcoal placeholder-charcoal-light focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all disabled:opacity-60';

export function Field({ label, htmlFor, error, hint, required, children, className = '' }) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={htmlFor} className="block text-sm font-semibold text-charcoal mb-1.5">
          {label} {required && <span className="text-accent">*</span>}
        </label>
      )}
      {children}
      {hint && !error && <p className="text-[11px] text-charcoal-light mt-1">{hint}</p>}
      {error && <p className="text-xs text-rose-600 mt-1 font-medium" role="alert">{error}</p>}
    </div>
  );
}
export const Input = React.forwardRef(({ className = '', invalid, ...rest }, ref) => (
  <input ref={ref} className={`${inputCls} ${invalid ? 'border-rose-400 focus:ring-rose-300' : ''} ${className}`} aria-invalid={invalid || undefined} {...rest} />
));
export const Textarea = ({ className = '', invalid, ...rest }) => (
  <textarea className={`${inputCls} resize-y min-h-[84px] ${invalid ? 'border-rose-400' : ''} ${className}`} {...rest} />
);
export const Select = ({ className = '', children, ...rest }) => (
  <select className={`${inputCls} cursor-pointer pr-8 ${className}`} {...rest}>{children}</select>
);

/* ---------- Modal & konfirmasi ---------- */
export function Modal({ open = true, onClose, title, subtitle, size = 'md', children, footer }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose?.(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;
  const widths = { sm: 'max-w-md', md: 'max-w-2xl', lg: 'max-w-4xl' };
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-charcoal/55 backdrop-blur-sm animate-fadeIn" onClick={onClose} />
      <div className={`relative w-full ${widths[size]} max-h-[92vh] flex flex-col bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl anim-reveal-up`}>
        <div className="flex items-start justify-between gap-4 px-6 pt-5 pb-4 border-b border-line-soft">
          <div>
            <h3 className="text-xl font-bold text-primary">{title}</h3>
            {subtitle && <p className="text-xs text-charcoal-muted mt-0.5">{subtitle}</p>}
          </div>
          <IconButton label="Tutup" onClick={onClose}><X className="w-5 h-5" /></IconButton>
        </div>
        <div className="px-6 py-5 overflow-y-auto">{children}</div>
        {footer && <div className="px-6 py-4 border-t border-line-soft flex flex-col-reverse sm:flex-row sm:justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
}

export function ConfirmDialog({ open, title = 'Konfirmasi', message, confirmLabel = 'Hapus', danger = true, loading, onConfirm, onCancel }) {
  return (
    <Modal
      open={open}
      onClose={loading ? undefined : onCancel}
      title={title}
      size="sm"
      footer={
        <>
          <Button variant="outline" onClick={onCancel} disabled={loading}>Batal</Button>
          <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm} loading={loading}>{confirmLabel}</Button>
        </>
      }
    >
      <div className="flex gap-3">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${danger ? 'bg-rose-100 text-rose-600' : 'bg-secondary text-primary'}`}>
          <AlertTriangle className="w-5 h-5" />
        </div>
        <p className="text-sm text-charcoal-muted leading-relaxed pt-1.5">{message}</p>
      </div>
    </Modal>
  );
}

/* ---------- Paginasi ---------- */
export function Pagination({ page, totalPages, onChange, className = '' }) {
  if (totalPages <= 1) return null;
  const pages = [];
  const start = Math.max(1, Math.min(page - 2, totalPages - 4));
  const end = Math.min(totalPages, start + 4);
  for (let p = start; p <= end; p++) pages.push(p);
  const btn = 'min-w-[2.25rem] h-9 px-2 rounded-lg text-sm font-semibold border transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/30';
  return (
    <nav className={`flex items-center justify-center gap-1.5 flex-wrap ${className}`} aria-label="Paginasi">
      <button className={`${btn} bg-white border-line text-charcoal disabled:opacity-40 disabled:cursor-not-allowed hover:bg-secondary/40`} disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Halaman sebelumnya">
        <ChevronLeft className="w-4 h-4 mx-auto" />
      </button>
      {start > 1 && (<><button className={`${btn} bg-white border-line`} onClick={() => onChange(1)}>1</button>{start > 2 && <span className="text-charcoal-light">…</span>}</>)}
      {pages.map((p) => (
        <button key={p} onClick={() => onChange(p)} aria-current={p === page ? 'page' : undefined}
          className={`${btn} ${p === page ? 'bg-primary border-primary text-white' : 'bg-white border-line text-charcoal hover:bg-secondary/40'}`}>{p}</button>
      ))}
      {end < totalPages && (<>{end < totalPages - 1 && <span className="text-charcoal-light">…</span>}<button className={`${btn} bg-white border-line`} onClick={() => onChange(totalPages)}>{totalPages}</button></>)}
      <button className={`${btn} bg-white border-line text-charcoal disabled:opacity-40 disabled:cursor-not-allowed hover:bg-secondary/40`} disabled={page >= totalPages} onClick={() => onChange(page + 1)} aria-label="Halaman berikutnya">
        <ChevronRight className="w-4 h-4 mx-auto" />
      </button>
    </nav>
  );
}

/* ---------- Heading, breadcrumb, banner ---------- */
export function Breadcrumb({ items = [], className = '' }) {
  if (!items.length) return null;
  return (
    <nav aria-label="Jejak halaman" className={`flex items-center flex-wrap gap-1.5 text-sm text-primary-dark/80 ${className}`}>
      {items.map((it, i) => (
        <React.Fragment key={`${it.label}-${i}`}>
          {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-charcoal-light" aria-hidden="true" />}
          {it.onClick && i < items.length - 1
            ? <button type="button" onClick={it.onClick} className="hover:text-primary hover:underline underline-offset-4 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40">{it.label}</button>
            : <span aria-current={i === items.length - 1 ? 'page' : undefined} className={i === items.length - 1 ? 'font-medium text-primary-dark' : ''}>{it.label}</span>}
        </React.Fragment>
      ))}
    </nav>
  );
}

/* Banner halaman dalam: breadcrumb, judul, deskripsi, tombol, dan ilustrasi di kanan */
export function PageBanner({ crumbs, title, description, action, art, className = '', children }) {
  return (
    <section className={`relative overflow-hidden rounded-[2rem] bg-gradient-banner ${className}`}>
      {art && <div className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[55%] flex items-end justify-end opacity-30 md:opacity-100" aria-hidden="true">{art}</div>}
      <div className="relative px-6 sm:px-10 py-8 sm:py-10 md:max-w-[58%]">
        <Breadcrumb items={crumbs} className="mb-5" />
        <h1 className="text-3xl sm:text-4xl font-extrabold text-primary-dark">{title}</h1>
        {description && <p className="text-base text-charcoal leading-relaxed max-w-xl mt-3">{description}</p>}
        {action && <div className="mt-6">{action}</div>}
        {children}
      </div>
    </section>
  );
}

export function PageHeader({ title, description, children, className = '' }) {
  return (
    <div className={`mb-8 ${className}`}>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-primary-dark">{title}</h1>
      {description && <p className="text-base text-charcoal-muted max-w-2xl leading-relaxed mt-2">{description}</p>}
      {children}
    </div>
  );
}

/* Lingkaran ikon berlatar mint seperti di mockup */
export function IconBubble({ icon: Icon, tone = 'mint', size = 'md', className = '' }) {
  const tones = { mint: 'bg-secondary text-primary', sand: 'bg-sand text-gold-dark', white: 'bg-white text-primary shadow-soft' };
  const sizes = { sm: 'w-10 h-10', md: 'w-12 h-12', lg: 'w-14 h-14' };
  const icon = { sm: 'w-5 h-5', md: 'w-6 h-6', lg: 'w-7 h-7' };
  return (
    <span className={`inline-flex items-center justify-center rounded-full flex-shrink-0 ${tones[tone]} ${sizes[size]} ${className}`}>
      <Icon className={icon[size]} aria-hidden="true" />
    </span>
  );
}

export function SectionTitle({ title, subtitle, action, center = false }) {
  return (
    <div className={`flex ${center ? 'flex-col items-center text-center' : 'items-end justify-between'} gap-3 mb-6`}>
      <div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-primary-dark">{title}</h2>
        {subtitle && <p className="text-sm text-charcoal-muted mt-1 max-w-xl">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

/* ---------- Toast (dipakai oleh <Toasts/>) ---------- */
export const TOAST_STYLES = {
  success: { cls: 'bg-emerald-50 border-emerald-200 text-emerald-900', icon: CheckCircle2, ic: 'text-emerald-600' },
  error: { cls: 'bg-rose-50 border-rose-200 text-rose-900', icon: AlertCircle, ic: 'text-rose-600' },
  info: { cls: 'bg-white border-line text-charcoal', icon: Info, ic: 'text-primary' }
};
