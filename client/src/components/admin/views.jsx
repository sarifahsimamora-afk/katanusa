import React, { useEffect, useState, useCallback } from 'react';
import { BookOpen, Globe2, Landmark, Users, BadgeCheck, Clock, FilePen, FileText, Download, Save, KeyRound } from 'lucide-react';
import { api } from '../../services/api';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Badge, Button, Card, ErrorState, Field, Input, Spinner } from '../ui/ui';
import { LineChart, DonutChart, BarList } from './charts';
import { STATUS_META, formatDate, formatNumber, shortDialect } from '../../lib/format';

function StatCard({ icon: Icon, label, value, tone = 'bg-secondary/60 text-primary', onClick }) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag onClick={onClick} className={`text-left bg-white rounded-2xl p-4 sm:p-5 shadow-soft ${onClick ? 'hover:shadow-card transition-shadow' : ''}`}>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${tone}`}><Icon className="w-5 h-5" /></div>
      <div className="text-2xl sm:text-3xl font-bold text-charcoal leading-none">{formatNumber(value)}</div>
      <div className="text-xs text-charcoal-muted mt-1.5">{label}</div>
    </Tag>
  );
}

function useAdminStats() {
  const [state, setState] = useState({ loading: true, error: '', data: null });
  const load = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: '' }));
    try { const r = await api.getAdminStats(); setState({ loading: false, error: '', data: r }); }
    catch (e) { setState({ loading: false, error: e.message, data: null }); }
  }, []);
  useEffect(() => { load(); }, [load]);
  return { ...state, reload: load };
}

/* ---------------- Dashboard ---------------- */
export function DashboardView() {
  const { navigate } = useApp();
  const { loading, error, data, reload } = useAdminStats();
  if (loading) return <Spinner label="Memuat statistik…" />;
  if (error) return <ErrorState message={error} onRetry={reload} />;
  const { stats: s, recentWords } = data;
  const go = (section) => () => navigate('admin', { section });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={BookOpen} label="Total Kosakata" value={s.totalWords} onClick={go('kosakata')} />
        <StatCard icon={Globe2} label="Bahasa Daerah" value={s.totalLanguages} tone="bg-[#E3F1EC] text-primary" onClick={go('bahasa')} />
        <StatCard icon={Landmark} label="Dialek" value={s.totalDialects} tone="bg-[#FBE6E6] text-accent-dark" onClick={go('dialek')} />
        <StatCard icon={Users} label="Pengguna" value={s.totalUsers} tone="bg-[#F5E5C4] text-gold-dark" onClick={go('pengguna')} />
        <StatCard icon={BadgeCheck} label="Terverifikasi" value={s.statusCounts.verified} tone="bg-emerald-50 text-emerald-700" />
        <StatCard icon={Clock} label="Menunggu Verifikasi" value={s.statusCounts.review} tone="bg-amber-50 text-amber-700" />
        <StatCard icon={FilePen} label="Draf" value={s.statusCounts.draft} tone="bg-gray-100 text-gray-600" />
        <StatCard icon={FileText} label="Artikel Budaya" value={s.totalArticles} tone="bg-secondary/60 text-primary" onClick={go('artikel')} />
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <Card className="lg:col-span-3">
          <h2 className="text-lg font-bold text-primary-dark">Pertumbuhan Kosakata</h2>
          <p className="text-xs text-charcoal-muted mb-3">Total kosakata kumulatif per bulan (6 bulan terakhir), dihitung dari tanggal input.</p>
          <LineChart points={s.growth.map((g) => ({ label: g.label, value: g.total }))} />
        </Card>
        <Card className="lg:col-span-2">
          <h2 className="text-lg font-bold text-primary-dark mb-3">Status Kosakata</h2>
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-5">
            <DonutChart segments={[
              { label: 'Terverifikasi', value: s.statusCounts.verified, color: '#05613F' },
              { label: 'Menunggu Verifikasi', value: s.statusCounts.review, color: '#E0A93A' },
              { label: 'Draf', value: s.statusCounts.draft, color: '#D64545' }
            ]} />
            <ul className="space-y-2 text-sm w-full">
              {[['Terverifikasi', s.statusCounts.verified, '#05613F'], ['Menunggu Verifikasi', s.statusCounts.review, '#E0A93A'], ['Draf', s.statusCounts.draft, '#D64545']].map(([l, v, c]) => (
                <li key={l} className="flex items-center justify-between gap-3"><span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full" style={{ background: c }} />{l}</span><strong>{v}</strong></li>
              ))}
            </ul>
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <Card className="lg:col-span-3" padded={false}>
          <div className="px-5 pt-5 pb-3 flex items-center justify-between"><h2 className="text-lg font-bold text-primary-dark">Aktivitas Terbaru</h2><button onClick={go('kosakata')} className="text-xs font-semibold text-accent hover:underline">Kelola kosakata</button></div>
          {recentWords.length === 0 ? <p className="px-5 pb-5 text-sm text-charcoal-muted">Belum ada aktivitas.</p> : (
            <ul className="divide-y divide-line-soft">
              {recentWords.map((w) => (
                <li key={w.id} className="px-5 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0"><span className="font-bold text-primary">{w.local_word}</span><span className="block text-xs text-charcoal-muted truncate">{w.indonesian_meaning}</span></div>
                  <div className="text-right flex-shrink-0"><Badge tone={STATUS_META[w.verification_status]?.tone}>{STATUS_META[w.verification_status]?.label}</Badge><span className="block text-[11px] text-charcoal-light mt-1">{formatDate(w.updated_at)}</span></div>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card className="lg:col-span-2">
          <h2 className="text-lg font-bold text-primary-dark mb-4">Kosakata per Kategori</h2>
          <BarList items={s.byCategory.slice(0, 7)} />
        </Card>
      </div>
    </div>
  );
}

/* ---------------- Laporan ---------------- */
const csvCell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;

export function ReportsView() {
  const { showToast } = useApp();
  const { loading, error, data, reload } = useAdminStats();
  const [exporting, setExporting] = useState(false);

  const exportCsv = async () => {
    setExporting(true);
    try {
      const all = [];
      let page = 1, pages = 1;
      do {
        const r = await api.getWords({ page, limit: 100, status: 'all', sort: 'az' }, { admin: true });
        all.push(...r.data); pages = r.pagination.totalPages; page += 1;
      } while (page <= pages);
      const head = ['ID', 'Kata', 'Arti', 'Jenis Kata', 'Bahasa', 'Dialek', 'Kategori', 'Pelafalan', 'Contoh', 'Terjemahan Contoh', 'Status', 'Sumber', 'Diperbarui'];
      const lines = [head.map(csvCell).join(',')].concat(all.map((w) => [w.id, w.local_word, w.indonesian_meaning, w.word_type, w.language_name, w.dialect_name, w.category_name, w.pronunciation, w.example_local, w.example_indonesian, STATUS_META[w.verification_status]?.label, w.source, w.updated_at].map(csvCell).join(',')));
      const blob = new Blob([`\uFEFF${lines.join('\n')}`], { type: 'text/csv;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = `katanusa-kosakata-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
      URL.revokeObjectURL(url);
      showToast(`${all.length} kosakata diekspor ke CSV.`, 'success');
    } catch (e) { showToast(e.message, 'error'); } finally { setExporting(false); }
  };

  if (loading) return <Spinner />;
  if (error) return <ErrorState message={error} onRetry={reload} />;
  const s = data.stats;
  const verifiedPct = s.totalWords ? Math.round((s.statusCounts.verified / s.totalWords) * 100) : 0;
  const audioRec = s.audioCounts.recorded;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div><h2 className="text-2xl font-bold text-primary">Laporan</h2><p className="text-sm text-charcoal-muted">Ringkasan kualitas dan kelengkapan data kamus.</p></div>
        <Button icon={Download} onClick={exportCsv} loading={exporting}>Ekspor Kosakata (CSV)</Button>
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        <StatCard icon={BadgeCheck} label="Persentase terverifikasi" value={verifiedPct} tone="bg-emerald-50 text-emerald-700" />
        <StatCard icon={BookOpen} label="Kosakata dengan rekaman penutur" value={audioRec} />
        <StatCard icon={Clock} label="Perlu ditinjau (draf + menunggu)" value={s.statusCounts.draft + s.statusCounts.review} tone="bg-amber-50 text-amber-700" />
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <Card><h3 className="text-lg font-bold text-primary-dark mb-4">Per Kategori</h3><BarList items={s.byCategory} /></Card>
        <Card><h3 className="text-lg font-bold text-primary-dark mb-4">Per Dialek</h3><BarList items={s.byDialect.map((d) => ({ ...d, name: shortDialect(d.name) || d.name }))} color="#D64545" /></Card>
        <Card><h3 className="text-lg font-bold text-primary-dark mb-4">Jenis Audio</h3>
          <BarList items={[{ name: 'Rekaman penutur', count: s.audioCounts.recorded }, { name: 'Suara sintetis', count: s.audioCounts.synthetic }, { name: 'Tanpa audio', count: s.audioCounts.none }]} color="#E0A93A" />
          <p className="text-xs text-charcoal-muted mt-4">Menambah rekaman penutur asli meningkatkan kualitas pelafalan.</p>
        </Card>
        <Card><h3 className="text-lg font-bold text-primary-dark mb-4">Pertumbuhan per Bulan</h3>
          <BarList items={s.growth.map((g) => ({ name: g.label, count: g.added }))} color="#0A7A55" />
          <p className="text-xs text-charcoal-muted mt-4">Jumlah kosakata yang ditambahkan pada bulan tersebut.</p>
        </Card>
      </div>
    </div>
  );
}

/* ---------------- Pengaturan ---------------- */
export function SettingsView() {
  const { user, updateUser } = useAuth();
  const { showToast } = useApp();
  const [name, setName] = useState(user?.name || '');
  const [savingProfile, setSavingProfile] = useState(false);
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' });
  const [pwErr, setPwErr] = useState({});
  const [savingPw, setSavingPw] = useState(false);

  const saveProfile = async (e) => {
    e.preventDefault();
    if (!name.trim()) { showToast('Nama wajib diisi.', 'error'); return; }
    setSavingProfile(true);
    try { const r = await api.updateProfile({ name }); updateUser(r.user); showToast(r.message, 'success'); }
    catch (err) { showToast(err.message, 'error'); } finally { setSavingProfile(false); }
  };

  const savePw = async (e) => {
    e.preventDefault();
    const er = {};
    if (!pw.current) er.current = 'Password lama wajib diisi.';
    if (pw.next.length < 8) er.next = 'Minimal 8 karakter.';
    if (pw.next !== pw.confirm) er.confirm = 'Konfirmasi tidak sama.';
    setPwErr(er);
    if (Object.keys(er).length) return;
    setSavingPw(true);
    try { const r = await api.changePassword({ current_password: pw.current, new_password: pw.next }); showToast(r.message, 'success'); setPw({ current: '', next: '', confirm: '' }); }
    catch (err) { setPwErr({ current: err.message }); showToast(err.message, 'error'); } finally { setSavingPw(false); }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div><h2 className="text-2xl font-bold text-primary">Pengaturan</h2><p className="text-sm text-charcoal-muted">Kelola profil dan keamanan akun Anda.</p></div>
      <Card>
        <h3 className="text-lg font-bold text-primary-dark mb-4">Profil</h3>
        <form onSubmit={saveProfile} className="grid sm:grid-cols-2 gap-4">
          <Field label="Nama" htmlFor="pf-name"><Input id="pf-name" value={name} onChange={(e) => setName(e.target.value)} /></Field>
          <Field label="Email" htmlFor="pf-email" hint="Email tidak dapat diubah dari sini."><Input id="pf-email" value={user?.email || ''} disabled readOnly /></Field>
          <div className="sm:col-span-2"><Button type="submit" icon={Save} loading={savingProfile}>Simpan Profil</Button></div>
        </form>
      </Card>
      <Card>
        <h3 className="text-lg font-bold text-primary-dark mb-1 flex items-center gap-2"><KeyRound className="w-5 h-5 text-accent" />Ubah Password</h3>
        <p className="text-xs text-charcoal-muted mb-4">Gunakan password yang kuat dan unik. Wajib diganti jika masih memakai password bawaan.</p>
        <form onSubmit={savePw} className="grid sm:grid-cols-2 gap-4" noValidate>
          <Field label="Password Lama" htmlFor="pw-cur" error={pwErr.current} className="sm:col-span-2"><Input id="pw-cur" type="password" autoComplete="current-password" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} invalid={!!pwErr.current} /></Field>
          <Field label="Password Baru" htmlFor="pw-new" error={pwErr.next}><Input id="pw-new" type="password" autoComplete="new-password" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} invalid={!!pwErr.next} /></Field>
          <Field label="Konfirmasi Password Baru" htmlFor="pw-conf" error={pwErr.confirm}><Input id="pw-conf" type="password" autoComplete="new-password" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} invalid={!!pwErr.confirm} /></Field>
          <div className="sm:col-span-2"><Button type="submit" loading={savingPw}>Ubah Password</Button></div>
        </form>
      </Card>
    </div>
  );
}
