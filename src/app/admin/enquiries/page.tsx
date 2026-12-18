'use client';

import { useEffect, useState, useCallback } from 'react';
import AdminLayoutComp from '@/components/admin/AdminLayout';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Search } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { colors } from '@/lib/theme';
import type { DbEnquiry } from '@/types';

const STATUS_TABS = ['all', 'new', 'read', 'replied', 'archived'] as const;
type StatusTab = typeof STATUS_TABS[number];

const BADGE_STYLE: Record<string, { bg: string; color: string }> = {
  new:      { bg: `${colors.amber.brand}22`, color: colors.amber.brand },
  read:     { bg: `${colors.emerald.brand}22`, color: colors.emerald.brand },
  replied:  { bg: `${colors.navy.mid}22`, color: colors.navy.mid },
  archived: { bg: `${colors.text.muted}26`, color: colors.text.muted },
};

export default function EnquiriesPage() {
  const [status, setStatus] = useState<StatusTab>('all');
  const [search, setSearch] = useState('');
  const [data, setData] = useState<DbEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<DbEnquiry | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({ status, limit: '50', ...(search ? { search } : {}) });
      const res = await fetch(`/api/enquiries?${qs}`);
      const json = await res.json();
      setData(json.enquiries || []);
    } finally { setLoading(false); }
  }, [status, search]);

  useEffect(() => { load(); }, [load]);

  async function updateStatus(id: string, newStatus: string) {
    await fetch(`/api/enquiries/${id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    });
    setData((prev) => prev.map((e) => e.id === id ? { ...e, status: newStatus as DbEnquiry['status'] } : e));
    if (selected?.id === id) setSelected((s) => s ? { ...s, status: newStatus as DbEnquiry['status'] } : null);
  }

  return (
    <AdminLayoutComp>
      <div className="p-8">
        <div className="mb-6">
          <h1 className="font-display font-black text-2xl text-text-primary">Enquiries</h1>
          <p className="font-body text-sm text-text-muted mt-1">Contact form submissions from potential clients.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name or email…"
              className="pl-8 bg-ink-raised border-ink-border text-text-primary h-9 text-sm" />
          </div>
          <div className="flex gap-1">
            {STATUS_TABS.map((tab) => (
              <button key={tab} onClick={() => setStatus(tab)}
                className="font-heading text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded transition-all"
                style={{
                  background: status === tab ? colors.amber.brand : 'transparent',
                  color: status === tab ? colors.ink.void : colors.text.muted,
                  border: `1px solid ${status === tab ? colors.amber.brand : colors.ink.border}`,
                }}>
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="rounded-xl border overflow-hidden" style={{ borderColor: colors.ink.border }}>
          {loading ? (
            <div className="p-4 space-y-3">
              {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-12" style={{ background: colors.ink.raised }} />)}
            </div>
          ) : data.length === 0 ? (
            <p className="p-8 text-center font-body text-sm text-text-secondary">No enquiries found.</p>
          ) : (
            <table className="w-full">
              <thead style={{ background: colors.ink.raised }}>
                <tr>
                  {['Name', 'Email', 'Service', 'Date', 'Status', ''].map((h) => (
                    <th key={h} className="px-4 py-3 text-left font-heading text-[10px] font-bold uppercase tracking-widest text-text-muted">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map((e) => (
                  <tr key={e.id} onClick={() => setSelected(e)}
                    className="border-t cursor-pointer hover:bg-ink-raised transition-colors"
                    style={{ borderColor: colors.ink.border }}>
                    <td className="px-4 py-3 font-body text-sm text-text-primary">{e.name}</td>
                    <td className="px-4 py-3 font-body text-sm text-text-secondary">{e.email}</td>
                    <td className="px-4 py-3 font-body text-sm text-text-secondary">{e.service || '—'}</td>
                    <td className="px-4 py-3 font-body text-xs text-text-muted">{formatDate(e.created_at)}</td>
                    <td className="px-4 py-3">
                      <span className="font-heading text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded"
                        style={BADGE_STYLE[e.status] ?? BADGE_STYLE.archived}>{e.status}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button onClick={(ev) => { ev.stopPropagation(); setSelected(e); }}
                        className="font-heading text-[10px] font-bold text-amber-brand hover:text-amber-burn">
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Detail dialog */}
        <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
          <DialogContent className="bg-ink-base border-ink-border max-w-lg">
            <DialogHeader>
              <div className="flex items-center gap-3">
                <DialogTitle className="font-display font-bold text-text-primary">
                  {selected?.name}
                </DialogTitle>
                {selected && (
                  <span className="font-heading text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded"
                    style={BADGE_STYLE[selected.status] ?? BADGE_STYLE.archived}>
                    {selected.status}
                  </span>
                )}
              </div>
            </DialogHeader>
            {selected && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div><p className="font-heading text-[10px] text-text-muted uppercase tracking-widest">Email</p><p className="font-body text-text-secondary">{selected.email}</p></div>
                  <div><p className="font-heading text-[10px] text-text-muted uppercase tracking-widest">Phone</p><p className="font-body text-text-secondary">{selected.phone || '—'}</p></div>
                  <div><p className="font-heading text-[10px] text-text-muted uppercase tracking-widest">Service</p><p className="font-body text-text-secondary">{selected.service || '—'}</p></div>
                  <div><p className="font-heading text-[10px] text-text-muted uppercase tracking-widest">Date</p><p className="font-body text-text-secondary">{formatDate(selected.created_at)}</p></div>
                </div>
                {selected.message && (
                  <div>
                    <p className="font-heading text-[10px] text-text-muted uppercase tracking-widest mb-1">Message</p>
                    <p className="font-body text-sm text-text-secondary leading-relaxed bg-ink-raised rounded-lg p-3">{selected.message}</p>
                  </div>
                )}
                <div className="pt-1 border-t" style={{ borderColor: colors.border.dark }}>
                  <p className="font-heading text-[10px] text-text-muted uppercase tracking-widest mb-2">Status</p>
                  <div className="flex gap-2 flex-wrap">
                    {(['read', 'replied', 'archived'] as const).map((s) => {
                      const isActive = selected.status === s;
                      const activeStyle = BADGE_STYLE[s];
                      return (
                        <button
                          key={s}
                          onClick={() => updateStatus(selected.id!, s)}
                          className="font-heading text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded border transition-all"
                          style={
                            isActive
                              ? { background: activeStyle.bg, borderColor: activeStyle.color, color: activeStyle.color }
                              : { background: 'transparent', borderColor: colors.border.dark, color: colors.text.muted }
                          }
                        >
                          {isActive ? `✓ ${s}` : `Mark as ${s}`}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayoutComp>
  );
}
