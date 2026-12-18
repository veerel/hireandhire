'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Send, CheckCircle, Mail, ExternalLink, Phone } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { animation, colors } from '@/lib/theme';

const SERVICES = [
  'Blog Writing',
  'Web Copywriting',
  'CaaS Retainer',
  'White Papers',
  'Product Descriptions',
  'Email & LinkedIn',
  'Other',
];

const PRE_SALE = [
  { q: 'How fast can you start?', a: 'Usually within 48 hours. Send us your brief and we assign a writer same day.' },
  { q: 'Do you sign NDAs?', a: 'Yes — we sign NDAs and non-competes on request. Your content, your IP, always.' },
  { q: 'What if I need revisions?', a: 'Growth and CaaS plans include unlimited revisions. Starter gets 2 rounds. We make it right.' },
];

function ContactFormInner() {
  const searchParams = useSearchParams();
  const preset = searchParams.get('service') ?? '';

  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    service: preset, message: '',
  });
  const [loading, setLoading]   = useState(false);
  const [success, setSuccess]   = useState(false);
  const [error, setError]       = useState('');

  function update(k: string, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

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
        const d = await res.json();
        setError(d.error || 'Something went wrong. Please try again.');
        return;
      }
      setSuccess(true);
      setForm({ name: '', email: '', phone: '', service: '', message: '' });
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-ink-void">
      {/* Hero */}
      <section className="pt-28 pb-16 bg-ink-deep border-b border-ink-border">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <motion.p
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4"
          >
            Get in Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.08 }}
            className="font-display font-black text-text-primary leading-tight mb-4"
            style={{ fontSize: 'clamp(34px, 4.5vw, 60px)' }}
          >
            Let&rsquo;s write something great.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.16 }}
            className="font-body text-lg text-text-secondary max-w-xl"
          >
            We respond within 24 hours on business days. Fill in what you need and we&rsquo;ll get back with a clear plan.
          </motion.p>
        </div>
      </section>

      {/* Main grid */}
      <section className="max-w-[1100px] mx-auto px-5 lg:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form */}
          <div className="lg:col-span-3">
            {success ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
                className="rounded-2xl border p-10 text-center"
                style={{ background: colors.ink.raised, borderColor: colors.border.amber }}
              >
                <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
                  style={{ background: colors.amber.faint, border: `1px solid ${colors.border.amber}` }}>
                  <CheckCircle size={28} style={{ color: colors.amber.brand }} />
                </div>
                <h2 className="font-display font-black text-2xl text-text-primary mb-3">
                  We got your message!
                </h2>
                <p className="font-body text-text-secondary leading-relaxed mb-6">
                  Expect a reply within 24 hours on business days. We&rsquo;ll review your brief and come back with a clear plan.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="font-heading text-sm font-bold text-amber-brand hover:text-amber-burn transition-colors"
                >
                  Send another message →
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <Label className="font-heading text-[10px] font-bold uppercase tracking-widest text-text-muted">
                      Name *
                    </Label>
                    <Input
                      required value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      placeholder="Your name"
                      className="bg-ink-raised border-ink-border text-text-primary placeholder:text-text-secondary/50 focus-visible:ring-amber-brand h-11"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="font-heading text-[10px] font-bold uppercase tracking-widest text-text-muted">
                      Email *
                    </Label>
                    <Input
                      type="email" required value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      placeholder="you@company.com"
                      className="bg-ink-raised border-ink-border text-text-primary placeholder:text-text-secondary/50 focus-visible:ring-amber-brand h-11"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <Label className="font-heading text-[10px] font-bold uppercase tracking-widest text-text-muted">
                      Phone
                    </Label>
                    <Input
                      type="tel" value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      placeholder="+91 98765 43210"
                      className="bg-ink-raised border-ink-border text-text-primary placeholder:text-text-secondary/50 focus-visible:ring-amber-brand h-11"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="font-heading text-[10px] font-bold uppercase tracking-widest text-text-muted">
                      Service
                    </Label>
                    <select
                      value={form.service}
                      onChange={(e) => update('service', e.target.value)}
                      className="w-full h-11 rounded-md px-3 font-body text-sm bg-ink-raised border border-ink-border text-text-primary focus:outline-none focus:ring-2 focus:ring-amber-brand"
                    >
                      <option value="">Select a service…</option>
                      {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="font-heading text-[10px] font-bold uppercase tracking-widest text-text-muted">
                    Message *
                  </Label>
                  <Textarea
                    required value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    placeholder="Tell us about your project — industry, audience, goals, volume…"
                    rows={5}
                    className="bg-ink-raised border-ink-border text-text-primary placeholder:text-text-secondary/50 focus-visible:ring-amber-brand resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm text-red-400 bg-red-950/40 border border-red-900/40 rounded-md px-3 py-2">
                    {error}
                  </p>
                )}

                <Button
                  type="submit" disabled={loading}
                  className="h-12 px-8 bg-amber-brand hover:bg-amber-burn text-ink-void font-heading font-bold text-sm transition-colors"
                >
                  {loading ? (
                    <span className="flex items-center gap-2"><span className="animate-spin inline-block w-4 h-4 border-2 border-ink-void/30 border-t-ink-void rounded-full" />Sending…</span>
                  ) : (
                    <span className="flex items-center gap-2"><Send size={15} />Send Message</span>
                  )}
                </Button>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-8">
            {/* Direct contact */}
            <div className="rounded-xl border p-6 space-y-4" style={{ background: colors.ink.raised, borderColor: colors.ink.border }}>
              <h3 className="font-heading font-bold text-sm uppercase tracking-widest text-text-primary">
                Reach us directly
              </h3>
              <a href="tel:+919791011174"
                className="flex items-center gap-3 font-body text-sm text-text-secondary hover:text-amber-brand transition-colors">
                <Phone size={15} style={{ color: colors.amber.brand }} />
                +91-97910 11174
              </a>
              <a href="mailto:sales@hireandhire.in"
                className="flex items-center gap-3 font-body text-sm text-text-secondary hover:text-amber-brand transition-colors">
                <Mail size={15} style={{ color: colors.amber.brand }} />
                sales@hireandhire.in
              </a>
              <a href="https://www.linkedin.com/company/hire-and-hire" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 font-body text-sm text-text-secondary hover:text-amber-brand transition-colors">
                <ExternalLink size={15} style={{ color: colors.amber.brand }} />
                LinkedIn — HIRE n HIRE
              </a>
            </div>

            {/* Pre-sale FAQs */}
            <div className="space-y-3">
              <h3 className="font-heading font-bold text-sm uppercase tracking-widest text-text-primary">
                Quick answers
              </h3>
              {PRE_SALE.map((item) => (
                <motion.div
                  key={item.q}
                  variants={animation.fadeUp}
                  className="card-hover rounded-xl border p-4"
                  style={{ background: colors.ink.base, borderColor: colors.ink.border }}
                >
                  <p className="font-heading font-bold text-sm text-text-primary mb-1">{item.q}</p>
                  <p className="font-body text-sm text-text-secondary leading-relaxed">{item.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ContactForm() {
  return (
    <Suspense>
      <ContactFormInner />
    </Suspense>
  );
}
