import React, { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { Plus, Search, Pencil, Trash2, Eye, Upload, X, RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api } from '../../services/api';
import { Button, Card, ConfirmDialog, EmptyState, ErrorState, Field, Input, Modal, Pagination, Select, Spinner, Textarea, IconButton } from '../ui/ui';

const PAGE = 10;

function FieldInput({ f, form, set, error, lookups }) {
  const val = form[f.name] ?? '';
  const id = `f-${f.name}`;
  const opts = typeof f.options === 'function' ? f.options(form, lookups) : f.options;
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);
  const { showToast } = useApp();

  let control;
  if (f.type === 'textarea' || f.type === 'markdown') {
    control = <Textarea id={id} value={val} rows={f.rows || (f.type === 'markdown' ? 12 : 3)} onChange={(e) => set(f.name, e.target.value)} invalid={!!error} placeholder={f.placeholder} className={f.type === 'markdown' ? 'font-mono text-xs' : ''} />;
  } else if (f.type === 'select') {
    control = (
      <Select id={id} value={val} onChange={(e) => set(f.name, e.target.value)}>
        {f.allowEmpty && <option value="">{f.emptyLabel || '— Tidak ada —'}</option>}
        {(opts || []).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </Select>
    );
  } else if (f.type === 'checkbox') {
    control = (
      <label className="inline-flex items-center gap-2 text-sm text-charcoal cursor-pointer select-none">
        <input id={id} type="checkbox" checked={!!form[f.name]} onChange={(e) => set(f.name, e.target.checked ? 1 : 0)} className="w-4 h-4 accent-[#05613F]" />
        {f.checkboxLabel}
      </label>
    );
  } else if (f.type === 'audio') {
    const upload = async (file) => {
      if (!file) return;
      setUploading(true);
      try {
        const res = await api.uploadAudio(file);
        set('audio_url', res.url); set('audio_type', 'recorded');
        showToast('Audio berhasil diunggah.', 'success');
      } catch (err) { showToast(err.message, 'error'); } finally { setUploading(false); if (fileRef.current) fileRef.current.value = ''; }
    };
    control = (
      <div className="space-y-2">
        <div className="flex gap-2">
          <Input id={id} value={val} onChange={(e) => set('audio_url', e.target.value)} placeholder="/uploads/audio/… atau https://…" invalid={!!error} />
          {val && <IconButton label="Hapus audio" onClick={() => { set('audio_url', ''); set('audio_type', 'synthetic'); }}><X className="w-4 h-4" /></IconButton>}
        </div>
        <div className="flex items-center gap-3">
          <input ref={fileRef} type="file" accept=".mp3,.wav,.ogg,.m4a,.webm,audio/*" className="hidden" onChange={(e) => upload(e.target.files?.[0])} />
          <Button variant="outline" size="sm" icon={Upload} loading={uploading} onClick={() => fileRef.current?.click()}>Unggah rekaman</Button>
          <span className="text-[11px] text-charcoal-light">mp3, wav, ogg, m4a (maks. 10 MB)</span>
        </div>
        {val && <audio controls src={val} className="w-full h-9" />}
      </div>
    );
  } else {
    control = <Input id={id} type={f.type || 'text'} value={val} onChange={(e) => set(f.name, e.target.value)} invalid={!!error} placeholder={f.placeholder} autoComplete={f.type === 'password' ? 'new-password' : 'off'} />;
  }
  return <Field label={f.type === 'checkbox' ? f.label : f.label} htmlFor={id} required={f.required} error={error} hint={f.hint} className={f.full ? 'sm:col-span-2' : ''}>{control}</Field>;
}

/**
 * Pengelola data generik: tabel + cari + filter + paginasi + detail + form tambah/ubah + konfirmasi hapus.
 * serverPaging=true  -> load({page, search, filters}) -> {rows, total}
 * serverPaging=false -> load() -> rows[] (dicari & dipaginasi di klien)
 */
export default function ResourceManager({
  title, singular, description, columns, load, serverPaging = false, searchKeys = [], filters = [],
  fields, emptyForm, toForm, onSave, onDelete, canDelete, rowTitle, detail, rowActions, lookups = {}, onChanged, readOnly = false
}) {
  const { showToast } = useApp();
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [debounced, setDebounced] = useState('');
  const [filterVals, setFilterVals] = useState({});
  const [page, setPage] = useState(1);

  const [editing, setEditing] = useState(null); // null | 'new' | row
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [viewing, setViewing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [delBusy, setDelBusy] = useState(false);
  const reqId = useRef(0);

  useEffect(() => { const t = setTimeout(() => setDebounced(search), 250); return () => clearTimeout(t); }, [search]);

  const refresh = useCallback(async () => {
    const id = ++reqId.current;
    setLoading(true); setError('');
    try {
      if (serverPaging) {
        const res = await load({ page, search: debounced, filters: filterVals });
        if (id !== reqId.current) return;
        setRows(res.rows); setTotal(res.total);
      } else {
        const all = await load();
        if (id !== reqId.current) return;
        setRows(all);
      }
    } catch (err) { if (id === reqId.current) setError(err.message); }
    finally { if (id === reqId.current) setLoading(false); }
  }, [load, serverPaging, page, debounced, filterVals]);
  useEffect(() => { refresh(); }, [refresh]);
  useEffect(() => { setPage(1); }, [debounced, filterVals]);

  // Mode klien: cari + filter + paginasi
  const view = useMemo(() => {
    if (serverPaging) return { list: rows, count: total, pages: Math.max(1, Math.ceil(total / PAGE)) };
    let list = rows;
    if (debounced.trim()) {
      const q = debounced.trim().toLowerCase();
      list = list.filter((r) => searchKeys.some((k) => String(r[k] ?? '').toLowerCase().includes(q)));
    }
    filters.forEach((f) => { if (filterVals[f.key]) list = list.filter((r) => String(r[f.key]) === String(filterVals[f.key])); });
    return { list: list.slice((page - 1) * PAGE, page * PAGE), count: list.length, pages: Math.max(1, Math.ceil(list.length / PAGE)) };
  }, [serverPaging, rows, total, debounced, filterVals, page, searchKeys, filters]);

  const openForm = (row) => { setEditing(row || 'new'); setForm(row ? toForm(row) : { ...emptyForm }); setErrors({}); };
  const setField = (name, value) => { setForm((f) => ({ ...f, [name]: value })); setErrors((e) => ({ ...e, [name]: undefined })); };

  const validate = () => {
    const e = {};
    fields.forEach((f) => {
      if (f.visible && !f.visible(form)) return;
      const v = form[f.name];
      if (f.required && (v === undefined || v === null || String(v).trim() === '')) e[f.name] = `${f.label} wajib diisi.`;
      else if (f.validate) { const msg = f.validate(v, form, editing === 'new'); if (msg) e[f.name] = msg; }
    });
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const save = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      const res = await onSave(form, editing === 'new' ? null : editing);
      showToast(res?.message || `${singular} berhasil disimpan.`, 'success');
      setEditing(null);
      await refresh(); onChanged?.();
    } catch (err) { showToast(err.message, 'error'); setErrors({ _form: err.message }); }
    finally { setSaving(false); }
  };

  const confirmDelete = async () => {
    setDelBusy(true);
    try {
      const res = await onDelete(deleting);
      showToast(res?.message || `${singular} berhasil dihapus.`, 'success');
      setDeleting(null);
      if (view.list.length === 1 && page > 1) setPage(page - 1); else await refresh();
      onChanged?.();
    } catch (err) { showToast(err.message, 'error'); setDeleting(null); }
    finally { setDelBusy(false); }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
        <div>
          <h2 className="text-2xl font-bold text-primary">{title}</h2>
          {description && <p className="text-sm text-charcoal-muted mt-0.5">{description}</p>}
        </div>
        {!readOnly && <Button icon={Plus} onClick={() => openForm(null)}>Tambah {singular}</Button>}
      </div>

      <Card padded={false}>
        <div className="p-4 flex flex-col md:flex-row gap-3 border-b border-line-soft">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-charcoal-light absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={`Cari ${singular.toLowerCase()}…`} aria-label={`Cari ${singular}`} className="!pl-10" />
          </div>
          {filters.map((f) => (
            <Select key={f.key} value={filterVals[f.key] || ''} onChange={(e) => setFilterVals((v) => ({ ...v, [f.key]: e.target.value }))} aria-label={f.label} className="md:w-48">
              <option value="">{f.label}: Semua</option>
              {(typeof f.options === 'function' ? f.options(lookups) : f.options).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </Select>
          ))}
          {(search || Object.values(filterVals).some(Boolean)) && (
            <Button variant="ghost" icon={RotateCcw} onClick={() => { setSearch(''); setFilterVals({}); }}>Reset</Button>
          )}
        </div>

        {error ? <div className="p-6"><ErrorState message={error} onRetry={refresh} /></div> : loading && rows.length === 0 ? <Spinner className="py-14" /> : view.list.length === 0 ? (
          <div className="p-6"><EmptyState title={`Tidak ada ${singular.toLowerCase()}`} description={debounced || Object.values(filterVals).some(Boolean) ? 'Tidak ada data yang cocok dengan pencarian/filter.' : `Belum ada ${singular.toLowerCase()} yang tersimpan.`} className="border-0" /></div>
        ) : (
          <div className={`overflow-x-auto transition-opacity ${loading ? 'opacity-60' : ''}`}>
            <table className="w-full text-sm min-w-[640px]">
              <thead>
                <tr className="bg-[#F7F4EA] text-left">
                  {columns.map((c) => <th key={c.key} className={`px-4 py-3 text-[11px] font-bold text-charcoal-muted ${c.className || ''}`}>{c.label}</th>)}
                  <th className="px-4 py-3 text-[11px] font-bold text-charcoal-muted text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line-soft">
                {view.list.map((r) => (
                  <tr key={r.id} className="hover:bg-secondary/15 transition-colors">
                    {columns.map((c) => <td key={c.key} className={`px-4 py-3 align-middle ${c.className || ''}`}>{c.render ? c.render(r) : r[c.key]}</td>)}
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      {rowActions?.(r, refresh)}
                      {detail && <IconButton label="Lihat detail" onClick={() => setViewing(r)} className="inline-flex"><Eye className="w-4 h-4" /></IconButton>}
                      {!readOnly && <IconButton label="Ubah" onClick={() => openForm(r)} className="inline-flex"><Pencil className="w-4 h-4" /></IconButton>}
                      {!readOnly && (!canDelete || canDelete(r)) && <IconButton label="Hapus" onClick={() => setDeleting(r)} className="inline-flex hover:!text-rose-600 hover:!bg-rose-50"><Trash2 className="w-4 h-4" /></IconButton>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="px-4 py-3 border-t border-line-soft flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-charcoal-muted">{view.count} data</span>
          <Pagination page={page} totalPages={view.pages} onChange={setPage} />
        </div>
      </Card>

      {/* Form tambah/ubah */}
      <Modal open={!!editing} onClose={() => !saving && setEditing(null)} size="lg"
        title={editing === 'new' ? `Tambah ${singular}` : `Ubah ${singular}`}
        footer={<><Button variant="outline" onClick={() => setEditing(null)} disabled={saving}>Batal</Button><Button type="submit" form="rm-form" loading={saving}>Simpan</Button></>}>
        <form id="rm-form" onSubmit={save} noValidate className="grid sm:grid-cols-2 gap-4">
          {errors._form && <p className="sm:col-span-2 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl p-3" role="alert">{errors._form}</p>}
          {fields.filter((f) => !f.visible || f.visible(form)).map((f) => (
            <FieldInput key={f.name} f={f} form={form} set={setField} error={errors[f.name]} lookups={lookups} />
          ))}
        </form>
      </Modal>

      {/* Detail */}
      <Modal open={!!viewing} onClose={() => setViewing(null)} title={viewing ? `Detail ${singular}` : ''} subtitle={viewing && rowTitle ? rowTitle(viewing) : ''} footer={<Button variant="outline" onClick={() => setViewing(null)}>Tutup</Button>}>
        {viewing && detail && (
          <dl className="divide-y divide-line-soft">
            {detail(viewing).filter((d) => d.value !== undefined && d.value !== null && d.value !== '').map((d) => (
              <div key={d.label} className="grid grid-cols-[130px_1fr] gap-3 py-2.5">
                <dt className="text-xs font-bold text-charcoal-muted pt-0.5">{d.label}</dt>
                <dd className="text-sm text-charcoal break-words whitespace-pre-line">{d.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </Modal>

      <ConfirmDialog open={!!deleting} loading={delBusy} onCancel={() => setDeleting(null)} onConfirm={confirmDelete}
        title={`Hapus ${singular}?`}
        message={deleting ? `${singular} “${rowTitle ? rowTitle(deleting) : ''}” akan dihapus permanen dan tidak dapat dikembalikan.` : ''} />
    </div>
  );
}
