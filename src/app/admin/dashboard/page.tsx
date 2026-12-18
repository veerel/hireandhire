'use client';

import AdminLayoutComp from '@/components/admin/AdminLayout';
import { useEffect, useState } from 'react';
import { formatDate } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { colors } from '@/lib/theme';

interface Stats {
  totalEnquiries: number; newEnquiries: number;
  blogsPublished: number; blogsDraft: number;
  testimonials: number; packages: number;
}
interface RecentEnquiry { id: string; name: string; email: string; service: string | null; status: string; created_at: string; }

const STATUS_COLORS: Record<string, string> = {
  new: colors.amber.brand, read: colors.emerald.brand,
  replied: colors.navy.mid, archived: colors.text.muted,
};

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [recent, setRecent] = useState<RecentEnquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/enquiries?limit=5').then((r) => r.json()),
      fetch('/api/blogs?admin=1&limit=1').then((r) => r.json()),
    ]).then(([eq, bl]) => {
      setStats({
        totalEnquiries: eq.total ?? 0, newEnquiries: eq.unread ?? 0,
        blogsPublished: bl.total ?? 0, blogsDraft: 0,
        testimonials: 0, packages: 0,
      });
      setRecent(eq.enquiries?.slice(0, 5) ?? []);
    }).finally(() => setLoading(false));
  }, []);

  const STAT_CARDS = stats ? [
    { label: 'Total Enquiries', value: stats.totalEnquiries, sub: `${stats.newEnquiries} new`, subColor: colors.emerald.brand },
    { label: 'Blogs Published', value: stats.blogsPublished, sub: 'published', subColor: colors.text.muted },
    { label: 'Testimonials', value: '—', sub: 'check manage', subColor: colors.text.muted },
    { label: 'Packages', value: '—', sub: 'check manage', subColor: colors.text.muted },
  ] : [];

  return (
    <AdminLayoutComp>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="font-display font-black text-2xl text-text-primary">Dashboard</h1>
          <p className="font-body text-sm text-text-muted mt-1">Welcome back, admin.</p>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24" style={{ background: colors.ink.raised }} />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {STAT_CARDS.map((s) => (
              <div key={s.label} className="rounded-xl border p-5"
                style={{ background: colors.ink.raised, borderColor: colors.ink.border }}>
                <p className="font-body text-3xl font-bold text-text-primary mb-1">{s.value}</p>
                <p className="font-heading text-xs font-bold uppercase tracking-widest text-text-muted">{s.label}</p>
                <p className="font-body text-xs mt-1" style={{ color: s.subColor }}>{s.sub}</p>
              </div>
            ))}
          </div>
        )}

        <div className="rounded-xl border overflow-hidden" style={{ borderColor: colors.ink.border }}>
          <div className="px-5 py-4 border-b" style={{ background: colors.ink.raised, borderColor: colors.ink.border }}>
            <h2 className="font-heading font-bold text-sm uppercase tracking-widest text-text-primary">Recent Enquiries</h2>
          </div>
          {loading ? (
            <div className="p-4 space-y-3">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-10" style={{ background: colors.ink.raised }} />)}</div>
          ) : recent.length === 0 ? (
            <p className="p-6 font-body text-sm text-text-secondary">No enquiries yet.</p>
          ) : (
            <table className="w-full">
              <thead style={{ background: colors.ink.raised }}>
                <tr>{['Name', 'Email', 'Service', 'Date', 'Status'].map((h) => <th key={h} className="px-4 py-3 text-left font-heading text-[10px] font-bold uppercase tracking-widest text-text-muted">{h}</th>)}</tr>
              </thead>
              <tbody>
                {recent.map((e) => (
                  <tr key={e.id} className="border-t" style={{ borderColor: colors.ink.border }}>
                    <td className="px-4 py-3 font-body text-sm text-text-primary">{e.name}</td>
                    <td className="px-4 py-3 font-body text-sm text-text-secondary">{e.email}</td>
                    <td className="px-4 py-3 font-body text-sm text-text-secondary">{e.service || '—'}</td>
                    <td className="px-4 py-3 font-body text-xs text-text-muted">{e.created_at ? formatDate(new Date(e.created_at)) : '—'}</td>
                    <td className="px-4 py-3">
                      <span className="font-heading text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded"
                        style={{ background: `${STATUS_COLORS[e.status] ?? colors.text.muted}22`, color: STATUS_COLORS[e.status] ?? colors.text.muted }}>
                        {e.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AdminLayoutComp>
  );
}
