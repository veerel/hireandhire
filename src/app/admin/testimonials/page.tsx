'use client';

import { useEffect, useState, useCallback } from 'react';
import AdminLayoutComp from '@/components/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Plus, Edit, Trash2, Star, Loader2 } from 'lucide-react';
import { colors } from '@/lib/theme';
import type { DbTestimonial } from '@/types';

interface TestimonialForm {
  id?: string; author_name: string; author_role: string; author_company: string;
  quote: string; rating: number; avatar_initials: string; is_visible: boolean; display_order: number;
}
const EMPTY: TestimonialForm = { author_name: '', author_role: '', author_company: '', quote: '', rating: 5, avatar_initials: '', is_visible: true, display_order: 0 };

export default function TestimonialsAdminPage() {
  const [items, setItems] = useState<DbTestimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<TestimonialForm>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/testimonials');
      const json = await res.json();
      setItems(json.testimonials || []);
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  function openNew() { setForm(EMPTY); setMsg(''); setOpen(true); }
  function openEdit(t: DbTestimonial) {
    setForm({ id: t.id, author_name: t.author_name, author_role: t.author_role || '', author_company: t.author_company || '', quote: t.quote, rating: t.rating, avatar_initials: t.avatar_initials || '', is_visible: Boolean(t.is_visible), display_order: t.display_order });
    setMsg(''); setOpen(true);
  }

  async function save() {
    setSaving(true); setMsg('');
    try {
      const method = form.id ? 'PUT' : 'POST';
      const url = form.id ? `/api/testimonials/${form.id}` : '/api/testimonials';
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (!res.ok) { const d = await res.json(); setMsg(d.error || 'Save failed.'); return; }
      setMsg('Saved!'); await load();
      setTimeout(() => setOpen(false), 600);
    } finally { setSaving(false); }
  }

  async function del(id: string) {
    if (!confirm('Delete?')) return;
    await fetch(`/api/testimonials/${id}`, { method: 'DELETE' });
    await load();
  }

  async function toggleVisible(t: DbTestimonial) {
    await fetch(`/api/testimonials/${t.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ is_visible: !t.is_visible }) });
    await load();
  }

  return (
    <AdminLayoutComp>
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display font-black text-2xl text-text-primary">Testimonials</h1>
            <p className="font-body text-sm text-text-muted mt-1">{items.length} testimonials</p>
          </div>
          <Button onClick={openNew} className="bg-amber-brand hover:bg-amber-burn text-ink-void font-heading font-bold">
            <Plus size={15} className="mr-1.5" /> Add
          </Button>
        </div>

        {loading ? (
          <div className="space-y-3">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-20" style={{ background: colors.ink.raised }} />)}</div>
        ) : (
          <div className="space-y-4">
            {items.map((t) => (
              <div key={t.id} className="rounded-xl border p-5 flex items-start gap-4"
                style={{ background: colors.ink.raised, borderColor: colors.ink.border }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-heading font-bold text-sm text-ink-void flex-shrink-0"
                  style={{ background: colors.amber.brand }}>
                  {t.avatar_initials || t.author_name.slice(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-heading font-bold text-sm text-text-primary">{t.author_name}</p>
                    <div className="flex gap-0.5">
                      {Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={10} className="fill-amber-brand text-amber-brand" />)}
                    </div>
                  </div>
                  <p className="font-body text-xs text-text-muted mb-2">{t.author_role}{t.author_company ? ` · ${t.author_company}` : ''}</p>
                  <p className="font-body text-sm text-text-secondary line-clamp-2 italic">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <Switch checked={Boolean(t.is_visible)} onCheckedChange={() => toggleVisible(t)} />
                  <button onClick={() => openEdit(t)} className="text-text-muted hover:text-amber-brand"><Edit size={14} /></button>
                  <button onClick={() => del(t.id)} className="text-text-muted hover:text-red-400"><Trash2 size={14} /></button>
                </div>
              </div>
            ))}
            {items.length === 0 && <p className="font-body text-center text-text-secondary py-12">No testimonials yet.</p>}
          </div>
        )}

        <Dialog open={open} onOpenChange={(o) => !o && setOpen(false)}>
          <DialogContent className="bg-ink-base border-ink-border max-w-lg">
            <DialogHeader>
              <DialogTitle className="font-display font-bold text-text-primary">{form.id ? 'Edit' : 'Add'} Testimonial</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1"><Label className="font-heading text-[10px] uppercase tracking-widest text-text-muted">Name *</Label><Input value={form.author_name} onChange={(e) => setForm({ ...form, author_name: e.target.value })} className="bg-ink-raised border-ink-border text-text-primary h-9 text-sm" /></div>
                <div className="space-y-1"><Label className="font-heading text-[10px] uppercase tracking-widest text-text-muted">Initials</Label><Input value={form.avatar_initials} onChange={(e) => setForm({ ...form, avatar_initials: e.target.value })} maxLength={3} className="bg-ink-raised border-ink-border text-text-primary h-9 text-sm" /></div>
                <div className="space-y-1"><Label className="font-heading text-[10px] uppercase tracking-widest text-text-muted">Role</Label><Input value={form.author_role} onChange={(e) => setForm({ ...form, author_role: e.target.value })} className="bg-ink-raised border-ink-border text-text-primary h-9 text-sm" /></div>
                <div className="space-y-1"><Label className="font-heading text-[10px] uppercase tracking-widest text-text-muted">Company</Label><Input value={form.author_company} onChange={(e) => setForm({ ...form, author_company: e.target.value })} className="bg-ink-raised border-ink-border text-text-primary h-9 text-sm" /></div>
              </div>
              <div className="space-y-1"><Label className="font-heading text-[10px] uppercase tracking-widest text-text-muted">Quote *</Label><Textarea value={form.quote} onChange={(e) => setForm({ ...form, quote: e.target.value })} rows={3} className="bg-ink-raised border-ink-border text-text-primary resize-none text-sm" /></div>
              <div className="flex items-center gap-6">
                <div className="space-y-1"><Label className="font-heading text-[10px] uppercase tracking-widest text-text-muted">Rating</Label>
                  <div className="flex gap-1">{[1,2,3,4,5].map((n) => <button key={n} type="button" onClick={() => setForm({ ...form, rating: n })}><Star size={18} className={n <= form.rating ? 'fill-amber-brand text-amber-brand' : 'text-text-muted'} /></button>)}</div>
                </div>
                <div className="flex items-center gap-2"><Label className="font-heading text-[10px] uppercase tracking-widest text-text-muted">Visible</Label><Switch checked={form.is_visible} onCheckedChange={(v) => setForm({ ...form, is_visible: v })} /></div>
              </div>
              {msg && <p className={`font-body text-sm ${msg === 'Saved!' ? 'text-emerald-brand' : 'text-red-400'}`}>{msg}</p>}
              <Button onClick={save} disabled={saving} className="w-full bg-amber-brand hover:bg-amber-burn text-ink-void font-heading font-bold">
                {saving ? <><Loader2 size={14} className="mr-2 animate-spin" />Saving…</> : 'Save'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayoutComp>
  );
}
