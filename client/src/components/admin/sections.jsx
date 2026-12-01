import React, { useCallback, useEffect, useState } from 'react';
import { BadgeCheck, Volume2, Globe2 } from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import ResourceManager from './ResourceManager';
import { Badge, Button, IconButton, Spinner } from '../ui/ui';
import { CATEGORY_ICONS } from '../../lib/icons';
import { STATUS_META, WORD_TYPES, shortDialect, formatDate } from '../../lib/format';
import { useApp } from '../../context/AppContext';

const statusBadge = (s) => <Badge tone={STATUS_META[s]?.tone || 'gray'}>{STATUS_META[s]?.label || s}</Badge>;
const trunc = (t, n = 70) => (t && t.length > n ? `${t.slice(0, n)}…` : t);

/* Memuat data rujukan (bahasa, dialek, kategori) untuk dropdown formulir */
function useLookups(version = 0) {
  const [lookups, setLookups] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    let alive = true;
    Promise.all([api.getLanguages({ admin: true }), api.getAllDialects({ admin: true }), api.getCategories({ admin: true })])
      .then(([l, d, c]) => alive && setLookups({ languages: l.data, dialects: d.data, categories: c.data }))
      .catch((e) => alive && setError(e.message));
    return () => { alive = false; };
  }, [version]);
  return { lookups, error };
}

/* ---------------- Kosakata ---------------- */
export function WordsSection() {
  const { lookups, error } = useLookups();
  const { showToast } = useApp();

  const load = useCallback(async ({ page, search, filters }) => {
    const res = await api.getWords({ page, limit: 10, q: search, status: filters.status || 'all', category_id: filters.category_id, sort: 'newest' }, { admin: true });
    return { rows: res.data, total: res.pagination.total };
  }, []);

  if (error) return <p className="text-rose-700 text-sm">{error}</p>;
  if (!lookups) return <Spinner />;

  const wordTypeOptions = (form) => {
    const base = WORD_TYPES.map((t) => ({ value: t.value, label: t.label }));
    if (form.word_type && !base.some((b) => b.value === form.word_type)) base.push({ value: form.word_type, label: form.word_type });
    return base;
  };

  return (
    <ResourceManager
      title="Kosakata" singular="Kosakata" description="Kelola kata, arti, pelafalan, audio, dan status verifikasi."
      serverPaging load={load} lookups={lookups}
      filters={[
        { key: 'status', label: 'Status', options: [{ value: 'verified', label: 'Terverifikasi' }, { value: 'review', label: 'Menunggu Verifikasi' }, { value: 'draft', label: 'Draf' }] },
        { key: 'category_id', label: 'Kategori', options: (lk) => lk.categories.map((c) => ({ value: c.id, label: c.name })) }
      ]}
      columns={[
        { key: 'local_word', label: 'Kata', render: (r) => <div><span className="font-bold text-primary text-base">{r.local_word}</span>{r.pronunciation && <span className="block text-[11px] font-mono text-charcoal-light">/{r.pronunciation.replace(/[[\]]/g, '')}/</span>}</div> },
        { key: 'indonesian_meaning', label: 'Arti', render: (r) => <span className="text-charcoal-muted">{trunc(r.indonesian_meaning)}</span> },
        { key: 'dialect_name', label: 'Dialek', render: (r) => (r.dialect_name ? <Badge tone="terracotta">{shortDialect(r.dialect_name)}</Badge> : <span className="text-charcoal-light">—</span>) },
        { key: 'category_name', label: 'Kategori', render: (r) => r.category_name || '—' },
        { key: 'verification_status', label: 'Status', render: (r) => statusBadge(r.verification_status) },
        { key: 'audio_type', label: 'Audio', render: (r) => (r.audio_type === 'recorded' && r.audio_url ? <Badge tone="green" icon={Volume2}>Rekaman</Badge> : <span className="text-xs text-charcoal-light">Sintetis</span>) }
      ]}
      fields={[
        { name: 'local_word', label: 'Kata Bahasa Daerah', required: true },
        { name: 'word_type', label: 'Jenis Kata', type: 'select', options: wordTypeOptions },
        { name: 'indonesian_meaning', label: 'Arti Bahasa Indonesia', type: 'textarea', required: true, full: true },
        { name: 'language_id', label: 'Bahasa', type: 'select', required: true, options: (f, lk) => lk.languages.map((l) => ({ value: l.id, label: l.name })) },
        { name: 'dialect_id', label: 'Dialek', type: 'select', allowEmpty: true, emptyLabel: '— Tanpa dialek —', options: (f, lk) => lk.dialects.filter((d) => String(d.language_id) === String(f.language_id)).map((d) => ({ value: d.id, label: d.name })) },
        { name: 'category_id', label: 'Kategori', type: 'select', allowEmpty: true, emptyLabel: '— Tanpa kategori —', options: (f, lk) => lk.categories.map((c) => ({ value: c.id, label: c.name })) },
        { name: 'pronunciation', label: 'Pelafalan / Fonetik', placeholder: 'mis. [ta.bik pun]' },
        { name: 'example_local', label: 'Contoh Kalimat (bahasa daerah)', type: 'textarea', full: true },
        { name: 'example_indonesian', label: 'Terjemahan Contoh Kalimat', type: 'textarea', full: true },
        { name: 'audio_url', label: 'Audio Penutur', type: 'audio', full: true, validate: (v) => (v && !/^(\/uploads\/audio\/[\w.-]+|https:\/\/\S+)$/.test(v) ? 'Gunakan hasil unggah atau tautan https.' : null) },
        { name: 'audio_type', label: 'Tipe Audio', type: 'select', options: [{ value: 'synthetic', label: 'Sintetis (suara browser)' }, { value: 'recorded', label: 'Rekaman penutur' }, { value: 'none', label: 'Tanpa audio' }] },
        { name: 'verification_status', label: 'Status Verifikasi', type: 'select', required: true, options: [{ value: 'draft', label: 'Draf' }, { value: 'review', label: 'Menunggu Verifikasi' }, { value: 'verified', label: 'Terverifikasi' }] },
        { name: 'source', label: 'Sumber Data', full: true, hint: 'Cantumkan sumber rujukan yang dapat ditelusuri.' },
        { name: 'is_popular', label: 'Kata Populer', type: 'checkbox', checkboxLabel: 'Tampilkan di daftar Kata Populer' }
      ]}
      emptyForm={{ local_word: '', indonesian_meaning: '', word_type: 'Nomina', language_id: String(lookups.languages[0]?.id || 1), dialect_id: '', category_id: '', pronunciation: '', example_local: '', example_indonesian: '', audio_url: '', audio_type: 'synthetic', verification_status: 'draft', source: '', is_popular: 0 }}
      toForm={(r) => ({ ...r, language_id: String(r.language_id ?? ''), dialect_id: r.dialect_id ? String(r.dialect_id) : '', category_id: r.category_id ? String(r.category_id) : '', pronunciation: r.pronunciation || '', example_local: r.example_local || '', example_indonesian: r.example_indonesian || '', audio_url: r.audio_url || '', source: r.source || '' })}
      onSave={(f, row) => {
        const payload = { ...f, language_id: Number(f.language_id), dialect_id: f.dialect_id ? Number(f.dialect_id) : null, category_id: f.category_id ? Number(f.category_id) : null, audio_url: f.audio_url || null };
        // audio kosong -> tidak boleh bertipe "recorded"
        if (!payload.audio_url && payload.audio_type === 'recorded') payload.audio_type = 'synthetic';
        return row ? api.updateWord(row.id, payload) : api.createWord(payload);
      }}
      onDelete={(r) => api.deleteWord(r.id)}
      rowTitle={(r) => r.local_word}
      rowActions={(r, refresh) => r.verification_status !== 'verified' && (
        <IconButton label="Tandai terverifikasi" className="inline-flex hover:!text-emerald-700 hover:!bg-emerald-50"
          onClick={async () => { try { await api.updateWord(r.id, { verification_status: 'verified' }); showToast(`“${r.local_word}” ditandai terverifikasi.`, 'success'); refresh(); } catch (e) { showToast(e.message, 'error'); } }}>
          <BadgeCheck className="w-4 h-4" />
        </IconButton>
      )}
      detail={(r) => [
        { label: 'Kata', value: r.local_word }, { label: 'Arti', value: r.indonesian_meaning }, { label: 'Pelafalan', value: r.pronunciation },
        { label: 'Jenis kata', value: r.word_type }, { label: 'Bahasa', value: r.language_name }, { label: 'Dialek', value: r.dialect_name },
        { label: 'Kategori', value: r.category_name }, { label: 'Contoh', value: r.example_local }, { label: 'Terjemahan', value: r.example_indonesian },
        { label: 'Status', value: STATUS_META[r.verification_status]?.label }, { label: 'Audio', value: r.audio_url || 'Sintetis' },
        { label: 'Sumber', value: r.source }, { label: 'Diperbarui', value: formatDate(r.updated_at) }
      ]}
    />
  );
}

/* ---------------- Kategori ---------------- */
export function CategoriesSection() {
  const load = useCallback(async () => (await api.getCategories({ admin: true })).data, []);
  return (
    <ResourceManager
      title="Kategori" singular="Kategori" description="Kelompok topik kosakata."
      load={load} searchKeys={['name', 'slug', 'description']}
      columns={[
        { key: 'name', label: 'Nama', render: (r) => <span className="font-semibold text-charcoal">{r.name}</span> },
        { key: 'slug', label: 'Slug', render: (r) => <code className="text-xs bg-secondary/40 px-1.5 py-0.5 rounded">{r.slug}</code> },
        { key: 'icon', label: 'Ikon' },
        { key: 'word_count', label: 'Jumlah Kata', render: (r) => <Badge tone="sage">{r.word_count}</Badge> }
      ]}
      fields={[
        { name: 'name', label: 'Nama Kategori', required: true },
        { name: 'slug', label: 'Slug', hint: 'Kosongkan untuk dibuat otomatis dari nama.' },
        { name: 'icon', label: 'Ikon', type: 'select', options: Object.keys(CATEGORY_ICONS).map((k) => ({ value: k, label: k })) },
        { name: 'description', label: 'Deskripsi', type: 'textarea', full: true }
      ]}
      emptyForm={{ name: '', slug: '', icon: 'Bookmark', description: '' }}
      toForm={(r) => ({ name: r.name, slug: r.slug, icon: r.icon || 'Bookmark', description: r.description || '' })}
      onSave={(f, row) => (row ? api.updateCategory(row.id, f) : api.createCategory(f))}
      onDelete={(r) => api.deleteCategory(r.id)} rowTitle={(r) => r.name}
      detail={(r) => [{ label: 'Nama', value: r.name }, { label: 'Slug', value: r.slug }, { label: 'Ikon', value: r.icon }, { label: 'Deskripsi', value: r.description }, { label: 'Jumlah kata', value: String(r.word_count) }]}
    />
  );
}

/* ---------------- Bahasa ---------------- */
export function LanguagesSection() {
  const load = useCallback(async () => (await api.getLanguages({ admin: true })).data, []);
  return (
    <ResourceManager
      title="Bahasa Daerah" singular="Bahasa" description="Daftar bahasa daerah yang dikelola di KataNusa."
      load={load} searchKeys={['name', 'code', 'region']}
      columns={[
        { key: 'name', label: 'Nama', render: (r) => <span className="inline-flex items-center gap-2 font-semibold text-charcoal"><Globe2 className="w-4 h-4 text-primary" />{r.name}</span> },
        { key: 'code', label: 'Kode', render: (r) => <code className="text-xs bg-secondary/40 px-1.5 py-0.5 rounded">{r.code}</code> },
        { key: 'region', label: 'Wilayah' },
        { key: 'word_count', label: 'Kata', render: (r) => r.word_count },
        { key: 'is_active', label: 'Status', render: (r) => (r.is_active ? <Badge tone="green">Aktif</Badge> : <Badge tone="gray">Segera hadir</Badge>) }
      ]}
      fields={[
        { name: 'name', label: 'Nama Bahasa', required: true },
        { name: 'code', label: 'Kode', required: true, hint: 'Huruf kecil tanpa spasi, mis. lampung.', validate: (v) => (/^[a-z0-9_-]+$/i.test(v || '') ? null : 'Hanya huruf, angka, - dan _.') },
        { name: 'region', label: 'Wilayah', full: true },
        { name: 'description', label: 'Deskripsi', type: 'textarea', full: true },
        { name: 'is_active', label: 'Status', type: 'checkbox', checkboxLabel: 'Bahasa aktif (tampil di kamus)' }
      ]}
      emptyForm={{ name: '', code: '', region: '', description: '', is_active: 1 }}
      toForm={(r) => ({ name: r.name, code: r.code, region: r.region || '', description: r.description || '', is_active: r.is_active ? 1 : 0 })}
      onSave={(f, row) => (row ? api.updateLanguage(row.id, f) : api.createLanguage(f))}
      onDelete={(r) => api.deleteLanguage(r.id)} rowTitle={(r) => r.name}
      detail={(r) => [{ label: 'Nama', value: r.name }, { label: 'Kode', value: r.code }, { label: 'Wilayah', value: r.region }, { label: 'Deskripsi', value: r.description }, { label: 'Jumlah kata', value: String(r.word_count) }, { label: 'Status', value: r.is_active ? 'Aktif' : 'Segera hadir' }]}
    />
  );
}

/* ---------------- Dialek ---------------- */
export function DialectsSection() {
  const { lookups } = useLookups();
  const load = useCallback(async () => (await api.getAllDialects({ admin: true })).data, []);
  if (!lookups) return <Spinner />;
  return (
    <ResourceManager
      title="Dialek" singular="Dialek" description="Dialek untuk setiap bahasa daerah." lookups={lookups}
      load={load} searchKeys={['name', 'language_name', 'description']}
      filters={[{ key: 'language_id', label: 'Bahasa', options: (lk) => lk.languages.map((l) => ({ value: l.id, label: l.name })) }]}
      columns={[
        { key: 'name', label: 'Dialek', render: (r) => <span className="font-semibold text-charcoal">{r.name}</span> },
        { key: 'language_name', label: 'Bahasa' },
        { key: 'word_count', label: 'Kata', render: (r) => <Badge tone="sage">{r.word_count}</Badge> },
        { key: 'description', label: 'Deskripsi', render: (r) => <span className="text-charcoal-muted text-xs">{trunc(r.description, 80)}</span> }
      ]}
      fields={[
        { name: 'language_id', label: 'Bahasa', type: 'select', required: true, options: (f, lk) => lk.languages.map((l) => ({ value: l.id, label: l.name })) },
        { name: 'name', label: 'Nama Dialek', required: true },
        { name: 'description', label: 'Deskripsi', type: 'textarea', full: true }
      ]}
      emptyForm={{ language_id: String(lookups.languages[0]?.id || 1), name: '', description: '' }}
      toForm={(r) => ({ language_id: String(r.language_id), name: r.name, description: r.description || '' })}
      onSave={(f, row) => (row ? api.updateDialect(row.id, { ...f, language_id: Number(f.language_id) }) : api.createDialect(f.language_id, f))}
      onDelete={(r) => api.deleteDialect(r.id)} rowTitle={(r) => r.name}
      detail={(r) => [{ label: 'Dialek', value: r.name }, { label: 'Bahasa', value: r.language_name }, { label: 'Deskripsi', value: r.description }, { label: 'Jumlah kata', value: String(r.word_count) }]}
    />
  );
}

/* ---------------- Artikel ---------------- */
export function ArticlesSection() {
  const { lookups } = useLookups();
  const load = useCallback(async () => (await api.getCultureArticles({ full: true })).data, []);
  if (!lookups) return <Spinner />;
  return (
    <ResourceManager
      title="Artikel Budaya" singular="Artikel" description="Artikel kebudayaan yang tampil di halaman Budaya. Isi mendukung format markdown sederhana (## judul, **tebal**, daftar)."
      lookups={lookups} load={load} searchKeys={['title', 'category', 'summary']}
      columns={[
        { key: 'title', label: 'Judul', render: (r) => <span className="font-semibold text-charcoal">{trunc(r.title, 60)}</span> },
        { key: 'category', label: 'Kategori', render: (r) => <Badge tone="gold">{r.category}</Badge> },
        { key: 'language_name', label: 'Bahasa' },
        { key: 'created_at', label: 'Dibuat', render: (r) => formatDate(r.created_at) }
      ]}
      fields={[
        { name: 'title', label: 'Judul', required: true, full: true },
        { name: 'category', label: 'Kategori Artikel', required: true },
        { name: 'language_id', label: 'Bahasa', type: 'select', required: true, options: (f, lk) => lk.languages.map((l) => ({ value: l.id, label: l.name })) },
        { name: 'slug', label: 'Slug', full: true, hint: 'Kosongkan untuk dibuat otomatis dari judul.' },
        { name: 'summary', label: 'Ringkasan', type: 'textarea', full: true },
        { name: 'content', label: 'Isi Artikel', type: 'markdown', required: true, full: true },
        { name: 'reference', label: 'Sumber / Rujukan', full: true, hint: 'Wajib dicantumkan agar informasi budaya dapat ditelusuri.' }
      ]}
      emptyForm={{ title: '', category: '', language_id: String(lookups.languages[0]?.id || 1), slug: '', summary: '', content: '', reference: '' }}
      toForm={(r) => ({ title: r.title, category: r.category, language_id: String(r.language_id), slug: r.slug, summary: r.summary || '', content: r.content || '', reference: r.reference || '' })}
      onSave={(f, row) => (row ? api.updateArticle(row.id, f) : api.createArticle(f))}
      onDelete={(r) => api.deleteArticle(r.id)} rowTitle={(r) => r.title}
      detail={(r) => [{ label: 'Judul', value: r.title }, { label: 'Kategori', value: r.category }, { label: 'Ringkasan', value: r.summary }, { label: 'Rujukan', value: r.reference }, { label: 'Dibuat', value: formatDate(r.created_at) }]}
    />
  );
}

/* ---------------- Pengguna ---------------- */
export function UsersSection() {
  const { user: me } = useAuth();
  const load = useCallback(async () => (await api.getUsers()).data, []);
  return (
    <ResourceManager
      title="Pengguna" singular="Pengguna" description="Akun pengelola yang dapat masuk ke panel admin."
      load={load} searchKeys={['name', 'email', 'role']}
      columns={[
        { key: 'name', label: 'Nama', render: (r) => <span className="font-semibold text-charcoal">{r.name}{r.id === me?.id && <Badge tone="sage" className="ml-2">Anda</Badge>}</span> },
        { key: 'email', label: 'Email' },
        { key: 'role', label: 'Peran', render: (r) => <Badge tone={r.role === 'superadmin' ? 'terracotta' : 'sage'}>{r.role}</Badge> },
        { key: 'created_at', label: 'Dibuat', render: (r) => formatDate(r.created_at) }
      ]}
      fields={[
        { name: 'name', label: 'Nama', required: true },
        { name: 'email', label: 'Email', type: 'email', required: true, validate: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v || '') ? null : 'Format email tidak valid.') },
        { name: 'role', label: 'Peran', type: 'select', options: [{ value: 'admin', label: 'Admin' }, { value: 'superadmin', label: 'Super Admin' }] },
        { name: 'password', label: 'Password', type: 'password', hint: 'Minimal 8 karakter. Kosongkan saat mengubah jika tidak ingin mengganti.', validate: (v, f, isNew) => ((isNew && !v) ? 'Password wajib diisi.' : v && v.length < 8 ? 'Minimal 8 karakter.' : null) }
      ]}
      emptyForm={{ name: '', email: '', role: 'admin', password: '' }}
      toForm={(r) => ({ name: r.name, email: r.email, role: r.role, password: '' })}
      onSave={(f, row) => { const p = { ...f }; if (!p.password) delete p.password; return row ? api.updateUser(row.id, p) : api.createUser(p); }}
      onDelete={(r) => api.deleteUser(r.id)} canDelete={(r) => r.id !== me?.id} rowTitle={(r) => r.name}
      detail={(r) => [{ label: 'Nama', value: r.name }, { label: 'Email', value: r.email }, { label: 'Peran', value: r.role }, { label: 'Dibuat', value: formatDate(r.created_at) }]}
    />
  );
}
