import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, AlertCircle, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { Logo, LoginLandscape, ArtImage } from '../components/common/Illustrations';
import { Button, Field, Input } from '../components/ui/ui';

export default function LoginPage() {
  const { login } = useAuth();
  const { navigate, showToast } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErr, setFieldErr] = useState({});

  const submit = async (e) => {
    e.preventDefault();
    const fe = {};
    if (!email.trim()) fe.email = 'Email wajib diisi.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) fe.email = 'Format email tidak valid.';
    if (!password) fe.password = 'Password wajib diisi.';
    setFieldErr(fe);
    if (Object.keys(fe).length) return;

    setError(''); setLoading(true);
    try {
      await login(email.trim(), password);
      showToast('Berhasil masuk. Selamat datang di Panel Admin.', 'success');
      navigate('admin');
    } catch (err) {
      setError(err.message || 'Email atau password salah.');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-3 sm:p-6">
      <div className="w-full max-w-5xl grid lg:grid-cols-2 bg-white rounded-[2rem] shadow-elevation overflow-hidden min-h-[600px]">
        <div className="hidden lg:flex relative flex-col items-center justify-start pt-20 px-10 text-center overflow-hidden">
          <ArtImage name="login-panel" className="absolute inset-0 w-full h-full object-cover">
            <LoginLandscape className="absolute inset-0 w-full h-full" />
          </ArtImage>
          <div className="relative">
            <Logo stacked />
            <p className="text-sm text-charcoal mt-5 max-w-xs mx-auto leading-relaxed">Jelajahi kekayaan bahasa daerah untuk Indonesia yang lebih berbudaya.</p>
          </div>
        </div>

        <div className="relative flex items-center justify-center px-5 sm:px-10 py-12 bg-background">
          <button onClick={() => navigate('home')} className="absolute top-5 left-5 inline-flex items-center gap-1.5 text-sm font-medium text-charcoal-muted hover:text-primary"><ArrowLeft className="w-4 h-4" />Kembali ke situs</button>
          <div className="w-full max-w-sm bg-white rounded-3xl shadow-soft p-6 sm:p-8">
            <div className="lg:hidden flex justify-center mb-6"><Logo /></div>
            <h1 className="text-2xl font-extrabold text-charcoal text-center">Masuk ke Akun</h1>
            <p className="text-sm text-charcoal-muted text-center mt-1 mb-6">Silakan masuk untuk melanjutkan</p>

            {error && (
              <div className="p-3.5 mb-5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-2" role="alert">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" /><span>{error}</span>
              </div>
            )}

            <form onSubmit={submit} className="space-y-4" noValidate>
              <Field label="Email" htmlFor="email" error={fieldErr.email}>
                <div className="relative">
                  <Mail className="w-4 h-4 text-charcoal-light absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                  <Input id="email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} invalid={!!fieldErr.email} placeholder="Masukkan email" className="!pl-10" />
                </div>
              </Field>
              <Field label="Password" htmlFor="password" error={fieldErr.password}>
                <div className="relative">
                  <Lock className="w-4 h-4 text-charcoal-light absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                  <Input id="password" type={show ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} invalid={!!fieldErr.password} placeholder="Masukkan password" className="!pl-10 !pr-11" />
                  <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Sembunyikan password' : 'Tampilkan password'} className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-charcoal-light hover:text-primary">
                    {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </Field>
              <Button type="submit" size="lg" className="w-full" loading={loading}>Masuk</Button>
            </form>
            <p className="text-xs text-charcoal-muted text-center mt-6 pt-5 border-t border-line-soft">Area khusus pengelola KataNusa. Lupa password? Hubungi administrator.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
