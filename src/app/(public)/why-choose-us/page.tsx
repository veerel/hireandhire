import Link from 'next/link';
import { Check, X } from 'lucide-react';
import type { Metadata } from 'next';
import StatCounter from '@/components/shared/StatCounter';
import { colors } from '@/lib/theme';
import DifferentiatorCards from './DifferentiatorCards';
import IndustryGrid from './IndustryGrid';
import { innerPageMetadata } from '@/lib/seo';

export const metadata: Metadata = innerPageMetadata['why-choose-us'];

const COMPARISON = [
  { feature: 'Content expertise',   hnh: 'Specialist',  freelancer: 'Variable',   agency: 'Generalist' },
  { feature: 'Cost',                hnh: 'Mid-range',   freelancer: 'Low–High',   agency: 'High' },
  { feature: 'Turnaround',          hnh: '3–7 days',    freelancer: 'Variable',   agency: '7–14 days' },
  { feature: 'SEO knowledge',       hnh: 'Built-in',    freelancer: 'Variable',   agency: 'Add-on' },
  { feature: 'Quality consistency', hnh: 'High',        freelancer: 'Variable',   agency: 'Medium' },
  { feature: 'Scalability',         hnh: 'High',        freelancer: 'Low',        agency: 'Medium' },
  { feature: 'White-label',         hnh: '✓',           freelancer: '✗',          agency: 'Rare' },
];

const CLIENTS = [
  {
    title: 'Corporates',
    desc: 'Internal comms, thought leadership, and SEO content for mid-to-large businesses with regular publishing needs. We handle the content calendar so your team focuses on strategy.',
  },
  {
    title: 'Marketing Agencies',
    desc: 'White-label content for agencies that need reliable writers without the overhead. Seamless delivery, your branding, no attribution required.',
  },
  {
    title: 'Web Builders & SaaS',
    desc: 'Product pages, onboarding docs, blog content, and case studies for digital products. We understand web audiences and conversion-first writing.',
  },
];

export default function WhyChooseUsPage() {
  return (
    <div className="min-h-screen bg-ink-void">
      {/* Hero */}
      <section className="pt-28 pb-16 bg-ink-deep border-b border-ink-border">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Why HIRE n HIRE
          </p>
          <h1
            className="font-display font-black text-text-primary leading-tight mb-4"
            style={{ fontSize: 'clamp(34px, 4.5vw, 60px)' }}
          >
            Not an agency.{' '}
            <span className="text-amber-brand italic">A partner.</span>
          </h1>
          <p className="font-body text-lg text-text-secondary max-w-xl">
            Most &ldquo;content agencies&rdquo; write blogs on the side. We write content full-time —
            which means we&rsquo;re just better at it.
          </p>
        </div>
      </section>

      {/* 6 differentiators — WC-01 + WC-02 */}
      <section className="py-24 bg-ink-void">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            What sets us apart
          </p>
          <h2 className="font-display font-black text-text-primary mb-12"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
            6 reasons clients stay.
          </h2>
          <DifferentiatorCards />
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-20 bg-ink-deep border-y border-ink-border">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            How we stack up
          </p>
          <h2 className="font-display font-black text-text-primary mb-10"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
            HIRE n HIRE vs. the alternatives.
          </h2>

          <div className="rounded-2xl border overflow-hidden" style={{ borderColor: colors.ink.border }}>
            <table className="w-full">
              <thead>
                <tr style={{ background: colors.ink.raised }}>
                  <th className="px-5 py-4 text-left font-heading text-[10px] font-bold uppercase tracking-widest text-text-muted">Feature</th>
                  <th className="px-5 py-4 text-center font-heading text-[10px] font-bold uppercase tracking-widest text-amber-brand">HIRE n HIRE</th>
                  <th className="px-5 py-4 text-center font-heading text-[10px] font-bold uppercase tracking-widest text-text-muted">Freelancer</th>
                  <th className="px-5 py-4 text-center font-heading text-[10px] font-bold uppercase tracking-widest text-text-muted">Full-service Agency</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row, i) => (
                  <tr
                    key={row.feature}
                    className="border-t"
                    style={{ borderColor: colors.ink.border, background: i % 2 === 0 ? colors.ink.void : colors.ink.base }}
                  >
                    <td className="px-5 py-3.5 font-body text-sm text-text-secondary">{row.feature}</td>
                    <td className="px-5 py-3.5 text-center font-body text-sm font-semibold text-amber-brand">
                      {row.hnh === '✓' ? <Check size={16} className="mx-auto text-emerald-brand" /> : row.hnh}
                    </td>
                    <td className="px-5 py-3.5 text-center font-body text-sm text-text-secondary">
                      {row.freelancer === '✗' ? <X size={16} className="mx-auto text-red-400/60" /> : row.freelancer}
                    </td>
                    <td className="px-5 py-3.5 text-center font-body text-sm text-text-secondary">{row.agency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Who we work with */}
      <section className="py-20 bg-ink-void">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Our Clients
          </p>
          <h2 className="font-display font-black text-text-primary mb-10"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
            Who we work with.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CLIENTS.map((c) => (
              <div key={c.title} className="rounded-xl border p-7"
                style={{ background: colors.ink.raised, borderColor: colors.ink.border }}>
                <h3 className="font-display font-bold text-xl text-text-primary mb-3">{c.title}</h3>
                <p className="font-body text-sm text-text-secondary leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Write For — WC-03 */}
      <section className="py-20 bg-ink-deep border-y border-ink-border">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Industries We Write For
          </p>
          <h2 className="font-display font-black text-text-primary mb-10"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
            Deep expertise. Any vertical.
          </h2>
          <IndustryGrid />
        </div>
      </section>

      {/* Stats strip — WC-04 fixed */}
      <section className="py-16 bg-ink-void border-b border-ink-border">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <StatCounter end={2000000} suffix="+" label="Words delivered"  numberClassName="text-4xl" />
            <StatCounter end={150}     suffix="+" label="Happy clients"    numberClassName="text-4xl" />
            <StatCounter end={312}     suffix="%" label="Avg ranking lift" numberClassName="text-4xl" />
            <StatCounter end={30}      suffix="+ yrs" label="Team experience" numberClassName="text-4xl" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-ink-border" style={{ background: colors.amber.faint }}>
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12 text-center">
          <h2 className="font-display font-black text-text-primary mb-4"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
            Ready to partner up?
          </h2>
          <p className="font-body text-text-secondary mb-8 max-w-md mx-auto">
            Start with a quick brief or browse our pricing to find the right plan.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact"
              className="inline-flex items-center font-heading font-bold text-sm bg-amber-brand hover:bg-amber-burn text-ink-void h-12 px-7 rounded-lg transition-colors">
              Get in Touch →
            </Link>
            <Link href="/pricing"
              className="inline-flex items-center font-heading font-bold text-sm border text-text-primary hover:bg-amber-faint h-12 px-7 rounded-lg transition-colors"
              style={{ borderColor: colors.border.amber }}>
              See Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
