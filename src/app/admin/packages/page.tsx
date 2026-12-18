'use client';

import { useEffect, useState, useCallback } from 'react';
import AdminLayoutComp from '@/components/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Plus, Edit, Trash2, X, Loader2 } from 'lucide-react';
import { colors } from '@/lib/theme';

interface PackageWithFeatures {
  id: string; name: string; type: 'blog' | 'caas'; price_display: string; price_period: string;
  is_featured: boolean; is_visible: boolean; badge_text: string | null;
  cta_text: string; display_order: number; features: string[];
}

interface PackageForm {
  id?: string; name: string; type: 'blog' | 'caas'; price_display: string; price_period: string;
  is_featured: boolean; is_visible: boolean; badge_text: string;
  cta_text: string; display_order: number; features: string[];
}
const EMPTY: PackageForm = { name: '', type: 'blog', price_display: '', price_period: 'per month', is_featured: false, is_visible: true, badge_text: '', cta_text: 'Get Started', display_order: 0, features: [''] };

export default function PackagesAdminPage() {
  const [items, setItems] = useState<PackageWithFeatures[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<PackageForm>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/packages');
      const json = await res.json();
      setItems(json.packages || []);
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  function openNew() { setForm(EMPTY); setMsg(''); setOpen(true); }
  function openEdit(p: PackageWithFeatures) {
    setForm({ id: p.id, name: p.name, type: p.type || 'blog', price_display: p.price_display, price_period: p.price_period, is_featured: Boolean(p.is_featured), is_visible: Boolean(p.is_visible), badge_text: p.badge_text || '', cta_text: p.cta_text, display_order: p.display_order, features: p.features.length ? p.features : [''] });
    setMsg(''); setOpen(true);
  }

  function addFeature() { setForm((f) => ({ ...f, features: [...f.features, ''] })); }
  function removeFeature(i: number) { setForm((f) => ({ ...f, features: f.features.filter((_, idx) => idx !== i) })); }
  function updateFeature(i: number, val: string) { setForm((f) => ({ ...f, features: f.features.map((fe, idx) => idx === i ? val : fe) })); }

  async function save() {
    setSaving(true); setMsg('');
    try {
      const payload = { ...form, features: form.features.filter((f) => f.trim()) };
      const method = form.id ? 'PUT' : 'POST';
      const url = form.id ? `/api/packages/${form.id}` : '/api/packages';
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) { const d = await res.json(); setMsg(d.error || 'Save failed.'); return; }
      setMsg('Saved!'); await load();
      setTimeout(() => setOpen(false), 600);
    } finally { setSaving(false); }
  }

  async function del(id: string) {
    if (!confirm('Delete this package?')) return;
    await fetch(`/api/packages/${id}`, { method: 'DELETE' });
    await load();
  }

  return (
    <AdminLayoutComp>
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display font-black text-2xl text-text-primary">Packages</h1>
            <p className="font-body text-sm text-text-muted mt-1">{items.length} packages</p>
          </div>
          <Button onClick={openNew} className="bg-amber-brand hover:bg-amber-burn text-ink-void font-heading font-bold">
            <Plus size={15} className="mr-1.5" /> Add Package
          </Button>
        </div>

        {loading ? (
          <div className="space-y-3">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-24" style={{ background: colors.ink.raised }} />)}</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {items.map((p) => (
              <div key={p.id} className="rounded-xl border p-5"
                style={{ background: colors.ink.raised, borderColor: p.is_featured ? colors.amber.brand : colors.ink.border }}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-heading text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded"
                    style={{ background: p.type === 'caas' ? colors.navy.brand : colors.ink.border, color: p.type === 'caas' ? colors.onBrand.text : colors.text.muted }}>
                    {p.type === 'caas' ? 'CaaS' : 'Blog'}
                  </span>
                  {p.badge_text && (
                    <span className="font-heading text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded text-ink-void"
                      style={{ background: colors.amber.brand }}>{p.badge_text}</span>
                  )}
                </div>
                <p className="font-heading font-bold text-text-muted text-xs uppercase tracking-widest">{p.name}</p>
                <p className="font-heading font-black text-2xl text-text-primary my-1">{p.price_display}</p>
                {p.price_period && <p className="font-body text-xs text-text-muted mb-3">{p.price_period}</p>}
                <ul className="space-y-1 mb-4">
                  {p.features.slice(0, 3).map((f, i) => <li key={i} className="font-body text-xs text-text-secondary">· {f}</li>)}
                  {p.features.length > 3 && <li className="font-body text-xs text-text-muted">+{p.features.length - 3} more</li>}
                </ul>
                <div className="flex items-center justify-between">
                  <Switch checked={Boolean(p.is_visible)} onCheckedChange={async (v) => { await fetch(`/api/packages/${p.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ is_visible: v }) }); await load(); }} />
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(p)} className="text-text-muted hover:text-amber-brand"><Edit size={14} /></button>
                    <button onClick={() => del(p.id)} className="text-text-muted hover:text-red-400"><Trash2 size={14} /></button>
                  </div>
                </div>
              </div>
            ))}
            {items.length === 0 && <p className="col-span-3 font-body text-center text-text-secondary py-12">No packages yet.</p>}
          </div>
        )}

        <Dialog open={open} onOpenChange={(o) => !o && setOpen(false)}>
          <DialogContent className="bg-ink-base border-ink-border max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="font-display font-bold text-text-primary">{form.id ? 'Edit' : 'New'} Package</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {/* Type selector */}
              <div className="space-y-1">
                <Label className="font-heading text-[10px] uppercase tracking-widest text-text-muted">Package Type</Label>
                <div className="flex gap-2">
                  {(['blog', 'caas'] as const).map((t) => (
                    <button key={t} type="button"
                      onClick={() => setForm({ ...form, type: t })}
                      className="flex-1 h-9 rounded-lg font-heading text-xs font-bold uppercase tracking-widest transition-all"
                      style={{
                        background: form.type === t ? colors.amber.brand : 'transparent',
                        color:      form.type === t ? colors.ink.void : colors.text.muted,
                        border:     `1px solid ${form.type === t ? colors.amber.brand : colors.ink.border}`,
                      }}>
                      {t === 'caas' ? 'CaaS Plan' : 'Blog Package'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1"><Label className="font-heading text-[10px] uppercase tracking-widest text-text-muted">Name *</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="bg-ink-raised border-ink-border text-text-primary h-9 text-sm" /></div>
                <div className="space-y-1"><Label className="font-heading text-[10px] uppercase tracking-widest text-text-muted">Price</Label><Input value={form.price_display} onChange={(e) => setForm({ ...form, price_display: e.target.value })} placeholder="₹9,999" className="bg-ink-raised border-ink-border text-text-primary h-9 text-sm" /></div>
                <div className="space-y-1"><Label className="font-heading text-[10px] uppercase tracking-widest text-text-muted">Period</Label><Input value={form.price_period} onChange={(e) => setForm({ ...form, price_period: e.target.value })} placeholder="per month" className="bg-ink-raised border-ink-border text-text-primary h-9 text-sm" /></div>
                <div className="space-y-1"><Label className="font-heading text-[10px] uppercase tracking-widest text-text-muted">Badge</Label><Input value={form.badge_text} onChange={(e) => setForm({ ...form, badge_text: e.target.value })} placeholder="Most Popular" className="bg-ink-raised border-ink-border text-text-primary h-9 text-sm" /></div>
              </div>
              <div className="flex gap-6">
                <div className="flex items-center gap-2"><Label className="font-heading text-[10px] uppercase tracking-widest text-text-muted">Featured</Label><Switch checked={form.is_featured} onCheckedChange={(v) => setForm({ ...form, is_featured: v })} /></div>
                <div className="flex items-center gap-2"><Label className="font-heading text-[10px] uppercase tracking-widest text-text-muted">Visible</Label><Switch checked={form.is_visible} onCheckedChange={(v) => setForm({ ...form, is_visible: v })} /></div>
              </div>
              <div className="space-y-2">
                <Label className="font-heading text-[10px] uppercase tracking-widest text-text-muted">Features</Label>
                {form.features.map((f, i) => (
                  <div key={i} className="flex gap-2">
                    <Input value={f} onChange={(e) => updateFeature(i, e.target.value)} placeholder={`Feature ${i + 1}`} className="bg-ink-raised border-ink-border text-text-primary h-9 text-sm flex-1" />
                    <button type="button" onClick={() => removeFeature(i)} className="text-text-muted hover:text-red-400 p-1"><X size={14} /></button>
                  </div>
                ))}
                <button type="button" onClick={addFeature} className="font-heading text-xs font-bold text-amber-brand hover:text-amber-burn flex items-center gap-1">
                  <Plus size={12} /> Add feature
                </button>
              </div>
              {msg && <p className={`font-body text-sm ${msg === 'Saved!' ? 'text-emerald-brand' : 'text-red-400'}`}>{msg}</p>}
              <Button onClick={save} disabled={saving} className="w-full bg-amber-brand hover:bg-amber-burn text-ink-void font-heading font-bold">
                {saving ? <><Loader2 size={14} className="mr-2 animate-spin" />Saving…</> : 'Save Package'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayoutComp>
  );
}
