'use client';

import { useState } from 'react';
import AdminLayoutComp from '@/components/admin/AdminLayout';
import { colors } from '@/lib/theme';
import { KeyRound, CheckCircle2, XCircle } from 'lucide-react';

export default function SettingsPage() {
  const [current, setCurrent]   = useState('');
  const [next, setNext]         = useState('');
  const [confirm, setConfirm]   = useState('');
  const [loading, setLoading]   = useState(false);
  const [success, setSuccess]   = useState(false);
  const [error, setError]       = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (next !== confirm) {
      setError('New passwords do not match.');
      return;
    }
    if (next.length < 8) {
      setError('New password must be at least 8 characters.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword: current, newPassword: next }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Something went wrong.');
      } else {
        setSuccess(true);
        setCurrent(''); setNext(''); setConfirm('');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  const inputStyle: React.CSSProperties = {
    background: colors.ink.base,
    border: `1px solid ${colors.border.dark}`,
    color: colors.text.primary,
    borderRadius: 8,
    padding: '10px 14px',
    fontFamily: 'var(--font-body)',
    fontSize: 14,
    width: '100%',
    outline: 'none',
  };

  return (
    <AdminLayoutComp>
      <div className="p-8 max-w-lg">
        <div className="mb-8">
          <h1 className="font-display font-black text-2xl text-text-primary">Settings</h1>
          <p className="font-body text-sm text-text-muted mt-1">Manage your admin account.</p>
        </div>

        <div className="rounded-xl border p-6" style={{ background: colors.ink.raised, borderColor: colors.border.dark }}>
          <div className="flex items-center gap-2 mb-6">
            <KeyRound size={16} style={{ color: colors.amber.brand }} />
            <h2 className="font-heading font-bold text-sm uppercase tracking-widest text-text-primary">Change Password</h2>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="font-heading text-xs font-bold uppercase tracking-widest text-text-muted">Current Password</label>
              <input
                type="password"
                value={current}
                onChange={(e) => setCurrent(e.target.value)}
                required
                autoComplete="current-password"
                style={inputStyle}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-heading text-xs font-bold uppercase tracking-widest text-text-muted">New Password</label>
              <input
                type="password"
                value={next}
                onChange={(e) => setNext(e.target.value)}
                required
                autoComplete="new-password"
                style={inputStyle}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-heading text-xs font-bold uppercase tracking-widest text-text-muted">Confirm New Password</label>
              <input
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
                autoComplete="new-password"
                style={inputStyle}
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 rounded-lg px-4 py-3" style={{ background: 'rgba(220,38,38,0.1)', border: '1px solid rgba(220,38,38,0.3)' }}>
                <XCircle size={14} className="text-red-400 shrink-0" />
                <p className="font-body text-sm text-red-400">{error}</p>
              </div>
            )}

            {success && (
              <div className="flex items-center gap-2 rounded-lg px-4 py-3" style={{ background: `${colors.emerald.brand}18`, border: `1px solid ${colors.emerald.brand}44` }}>
                <CheckCircle2 size={14} style={{ color: colors.emerald.brand }} className="shrink-0" />
                <p className="font-body text-sm" style={{ color: colors.emerald.brand }}>Password updated successfully.</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 px-5 py-2.5 rounded-lg font-heading text-sm font-bold uppercase tracking-widest transition-all disabled:opacity-50"
              style={{ background: colors.amber.brand, color: colors.ink.void }}
            >
              {loading ? 'Updating…' : 'Update Password'}
            </button>
          </form>
        </div>
      </div>
    </AdminLayoutComp>
  );
}
