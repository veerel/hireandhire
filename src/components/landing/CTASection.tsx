'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2, CheckCircle } from 'lucide-react';
import { colors } from '@/lib/theme';

const SERVICES = [
  'Blog Writing', 'Web Copywriting', 'SEO Content',
  'White Papers', 'Email Sequences', 'CaaS Retainer', 'Other',
];

export default function CTASection() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || 'Something went wrong. Please try again.');
      } else {
        setDone(true);
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-28"
      style={{ background: colors.amber.deep }}
    >
      {/* Ghost watermark */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none select-none"
        style={{
          fontFamily: '"Playfair Display", serif',
          fontSize: 'clamp(120px, 20vw, 260px)',
          fontWeight: 900,
          color: colors.onBrand.ghost,
          lineHeight: 1,
          whiteSpace: 'nowrap',
        }}
      >
        IMPRESS
      </div>

      <div className="relative max-w-[1100px] mx-auto px-5 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p
              className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] mb-4"
              style={{ color: colors.onBrand.muted }}
            >
              Ready to Start?
            </p>
            <h2
              className="font-display font-black leading-tight mb-4"
              style={{
                fontSize: 'clamp(34px, 4vw, 54px)',
                color: colors.onBrand.text,
              }}
            >
              Let&rsquo;s write something{' '}
              <em className="italic">great.</em>
            </h2>
            <p
              className="font-body text-lg leading-relaxed mb-8"
              style={{ color: colors.onBrand.soft }}
            >
              Tell us what you need. We&rsquo;ll come back with a plan within 24 hours.
            </p>
            <p
              className="font-body text-sm"
              style={{ color: colors.onBrand.muted }}
            >
              No credit card. No contracts. Just great content.
            </p>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {done ? (
              <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
                <CheckCircle size={48} style={{ color: colors.onBrand.text }} />
                <h3 className="font-display font-bold text-2xl" style={{ color: colors.onBrand.text }}>
                  Message received!
                </h3>
                <p className="font-body text-base" style={{ color: colors.onBrand.soft }}>
                  We&rsquo;ll be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="cta-name" className="font-heading text-xs font-bold uppercase tracking-widest"
                      style={{ color: colors.onBrand.soft }}>Name *</Label>
                    <Input
                      id="cta-name" required value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="bg-ink-void border-0 text-text-primary placeholder:text-text-muted focus-visible:ring-on-brand-text h-11"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="cta-email" className="font-heading text-xs font-bold uppercase tracking-widest"
                      style={{ color: colors.onBrand.soft }}>Email *</Label>
                    <Input
                      id="cta-email" type="email" required value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="bg-ink-void border-0 text-text-primary placeholder:text-text-muted focus-visible:ring-on-brand-text h-11"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="cta-phone" className="font-heading text-xs font-bold uppercase tracking-widest"
                      style={{ color: colors.onBrand.soft }}>Phone</Label>
                    <Input
                      id="cta-phone" value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="bg-ink-void border-0 text-text-primary placeholder:text-text-muted focus-visible:ring-on-brand-text h-11"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="cta-service" className="font-heading text-xs font-bold uppercase tracking-widest"
                      style={{ color: colors.onBrand.soft }}>Service</Label>
                    <select
                      id="cta-service" value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full h-11 rounded-md px-3 font-body text-sm bg-ink-void border-0 text-text-primary focus:outline-none focus:ring-2 focus:ring-on-brand-text"
                    >
                      <option value="">Select a service</option>
                      {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="cta-msg" className="font-heading text-xs font-bold uppercase tracking-widest"
                    style={{ color: colors.onBrand.soft }}>Message</Label>
                  <Textarea
                    id="cta-msg" rows={4} value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your content goals…"
                    className="bg-ink-void border-0 text-text-primary placeholder:text-text-muted focus-visible:ring-on-brand-text resize-none"
                  />
                </div>

                {error && (
                  <p className="font-body text-sm text-red-700 bg-red-50/80 rounded px-3 py-2">{error}</p>
                )}

                <Button
                  type="submit" disabled={loading}
                  className="w-full h-11 font-heading font-bold text-sm"
                  style={{ background: colors.ink.void, color: colors.text.primary }}
                >
                  {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Sending…</> : 'Send Message →'}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
