import Link from 'next/link';
import { Check, ArrowRight, Zap, Users, Building2 } from 'lucide-react';
import type { Metadata } from 'next';
import { colors } from '@/lib/theme';

export const metadata: Metadata = {
  title: 'Content as a Service (CaaS) | Monthly Content Retainer | HIRE n HIRE',
  description:
    'Content on autopilot. HIRE n HIRE\'s CaaS retainer delivers SEO blogs, web copy & more every month — without the briefing overhead. Monthly content writing India.',
  alternates: { canonical: 'https://hireandhire.in/caas' },
};

const INCLUDED = [
  { label: 'Word quota',       desc: 'Guaranteed monthly word count across any formats you need.' },
  { label: 'All formats',      desc: 'Blogs, web copy, product descriptions, email sequences — all covered.' },
  { label: 'Dedicated writer', desc: 'One writer learns your brand. Consistency, not chaos.' },
  { label: 'Unlimited revisions', desc: 'Every CaaS plan includes unlimited revision rounds.' },
  { label: 'Monthly strategy call', desc: 'Review rankings, adjust topics, plan next month together.' },
  { label: 'SEO included',     desc: 'Keyword research, SERP analysis, and meta copy on every piece.' },
];

const HOW_STEPS = [
  {
    num: '01',
    title: 'Onboard',
    desc: 'We run a 30-minute onboarding call, set up your brand voice doc, and establish the monthly brief template.',
  },
  {
    num: '02',
    title: 'Brief Once',
    desc: 'Each month, fill one short brief. We take it from there — research, write, format, and deliver on schedule.',
  },
  {
    num: '03',
    title: 'Receive Monthly',
    desc: 'Content lands in your Google Drive or CMS by a fixed date every month. Review, approve, and publish.',
  },
];

const FOR_WHO = [
  {
    icon: Users,
    title: 'Agencies',
    desc: 'White-label content at scale. Serve more clients without hiring more writers. We stay invisible.',
  },
  {
    icon: Building2,
    title: 'Corporates',
    desc: 'Replace the unpredictable freelancer mix with one reliable partner that knows your industry.',
  },
  {
    icon: Zap,
    title: 'Web Builders & SaaS',
    desc: 'Ship more content faster. Product pages, docs, and SEO blogs without context-switching.',
  },
];

const PLANS = [
  {
    name:          'Starter Plus',
    price:         '₹13,499',
    period:        'per month',
    wordRange:     '10,000–15,000 words',
    pricePerWord:  '₹1.20–1.35 / word',
    featured:      false,
    badge:         null,
    cta:           'Get Started',
    features: [
      '10,000–15,000 words/mo',
      'Up to 3 formats',
      'Dedicated writer',
      'Unlimited revisions',
      '7-day SLA',
      'Monthly brief call',
    ],
  },
  {
    name:          'Growth Deck',
    price:         '₹21,999',
    period:        'per month',
    wordRange:     '20,000–25,000 words',
    pricePerWord:  '₹0.88–1.10 / word',
    featured:      true,
    badge:         'Most Popular',
    cta:           'Start Growing',
    features: [
      '20,000–25,000 words/mo',
      'All formats',
      'Dedicated senior writer',
      'Unlimited revisions',
      '5-day SLA',
      'Weekly strategy sync',
    ],
  },
  {
    name:          'Growth Vault',
    price:         '₹27,999',
    period:        'per month',
    wordRange:     'Scalable',
    pricePerWord:  '<₹0.85 / word',
    featured:      false,
    badge:         null,
    cta:           'Talk to Us',
    features: [
      'Scalable word volume',
      'All formats + white-label',
      'Dedicated team (2 writers)',
      'Unlimited revisions',
      '48hr priority SLA',
      'Monthly strategy call + report',
    ],
  },
];

const COMPARISON = [
  { feature: 'Per-article pricing', perArticle: true,  caas: false },
  { feature: 'Monthly word guarantee', perArticle: false, caas: true },
  { feature: 'Dedicated writer', perArticle: false, caas: true },
  { feature: 'Priority SLA', perArticle: false, caas: true },
  { feature: 'Strategy session', perArticle: false, caas: true },
  { feature: 'White-label ready', perArticle: false, caas: true },
  { feature: 'Best for one-off pieces', perArticle: true, caas: false },
  { feature: 'Best for ongoing content', perArticle: false, caas: true },
];

export default function CaaSPage() {
  return (
    <div className="min-h-screen bg-ink-void">
      {/* Hero */}
      <section className="pt-28 pb-16 bg-ink-deep border-b border-ink-border">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Content as a Service
          </p>
          <h1
            className="font-display font-black text-text-primary leading-tight mb-4"
            style={{ fontSize: 'clamp(34px, 4.5vw, 60px)' }}
          >
            Content on <span className="text-amber-brand italic">autopilot.</span>
          </h1>
          <p className="font-body text-lg text-text-secondary max-w-xl mb-8">
            One monthly retainer. One dedicated writer. Guaranteed volume, all formats, zero
            overhead. The only content subscription built for serious publishers.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact?service=CaaS Retainer"
              className="inline-flex items-center gap-2 font-heading font-bold text-sm bg-amber-brand hover:bg-amber-burn text-ink-void h-12 px-7 rounded-lg transition-colors">
              Start Your Retainer <ArrowRight size={15} />
            </Link>
            <Link href="/pricing#caas"
              className="inline-flex items-center font-heading font-bold text-sm border text-text-primary hover:bg-amber-faint h-12 px-7 rounded-lg transition-colors"
              style={{ borderColor: colors.border.amber }}>
              View All Plans
            </Link>
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="py-20 bg-ink-void">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            What&rsquo;s Included
          </p>
          <h2 className="font-display font-black text-text-primary mb-10"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
            Everything you need. Nothing you don&rsquo;t.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INCLUDED.map((item) => (
              <div key={item.label}
                className="rounded-xl border p-6 flex gap-4"
                style={{ background: colors.ink.raised, borderColor: colors.ink.border }}>
                <span className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: colors.emerald.pale }}>
                  <Check size={12} style={{ color: colors.emerald.brand }} />
                </span>
                <div>
                  <p className="font-heading font-bold text-sm text-text-primary mb-1">{item.label}</p>
                  <p className="font-body text-sm text-text-secondary leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-ink-deep border-y border-ink-border">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            How It Works
          </p>
          <h2 className="font-display font-black text-text-primary mb-10"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
            Three steps to hands-off content.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_STEPS.map((step) => (
              <div key={step.num} className="rounded-xl border p-7 relative"
                style={{ background: colors.ink.base, borderColor: colors.ink.border }}>
                <span className="font-heading font-black text-5xl text-ink-border absolute top-5 right-6 select-none">
                  {step.num}
                </span>
                <h3 className="font-display font-bold text-xl text-text-primary mb-3 relative">{step.title}</h3>
                <p className="font-body text-sm text-text-secondary leading-relaxed relative">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="py-20 bg-ink-void">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Who It&rsquo;s For
          </p>
          <h2 className="font-display font-black text-text-primary mb-10"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
            Built for teams that ship content regularly.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FOR_WHO.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-xl border p-7"
                  style={{ background: colors.ink.raised, borderColor: colors.ink.border }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: colors.amber.faint, border: `1px solid ${colors.border.amber}` }}>
                    <Icon size={18} style={{ color: colors.amber.brand }} />
                  </div>
                  <h3 className="font-display font-bold text-xl text-text-primary mb-2">{item.title}</h3>
                  <p className="font-body text-sm text-text-secondary leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CaaS vs per-article */}
      <section className="py-20 bg-ink-deep border-y border-ink-border">
        <div className="max-w-[860px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            CaaS vs Per-Article
          </p>
          <h2 className="font-display font-black text-text-primary mb-10"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
            When does CaaS make sense?
          </h2>
          <div className="rounded-2xl border overflow-hidden" style={{ borderColor: colors.ink.border }}>
            <table className="w-full">
              <thead>
                <tr style={{ background: colors.ink.raised }}>
                  <th className="px-5 py-4 text-left font-heading text-[10px] font-bold uppercase tracking-widest text-text-muted">Feature</th>
                  <th className="px-5 py-4 text-center font-heading text-[10px] font-bold uppercase tracking-widest text-text-muted">Per Article</th>
                  <th className="px-5 py-4 text-center font-heading text-[10px] font-bold uppercase tracking-widest text-amber-brand">CaaS Retainer</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row, i) => (
                  <tr key={row.feature} className="border-t"
                    style={{ borderColor: colors.ink.border, background: i % 2 === 0 ? colors.ink.void : colors.ink.base }}>
                    <td className="px-5 py-3 font-body text-sm text-text-secondary">{row.feature}</td>
                    <td className="px-5 py-3 text-center">
                      {row.perArticle
                        ? <Check size={16} className="mx-auto" style={{ color: colors.emerald.brand }} />
                        : <span className="text-text-muted font-body text-sm">—</span>
                      }
                    </td>
                    <td className="px-5 py-3 text-center">
                      {row.caas
                        ? <Check size={16} className="mx-auto" style={{ color: colors.amber.brand }} />
                        : <span className="text-text-muted font-body text-sm">—</span>
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CaaS Plans */}
      <section className="py-24 bg-ink-void">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            CaaS Plans
          </p>
          <h2 className="font-display font-black text-text-primary mb-4"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
            Pick your volume.
          </h2>
          <p className="font-body text-text-secondary mb-12 max-w-lg">
            Rates are preset — custom packages are always welcome. All plans include a dedicated writer.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className="relative rounded-2xl p-8 flex flex-col"
                style={{
                  background:   plan.featured ? colors.ink.raised : colors.ink.base,
                  border:       `1px solid ${plan.featured ? colors.amber.brand : colors.border.amber}`,
                  boxShadow:    plan.featured ? '0 0 60px rgba(232,148,26,0.10)' : 'none',
                }}
              >
                {plan.featured && (
                  <div className="absolute inset-0 rounded-2xl pointer-events-none"
                    style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(232,148,26,0.07) 0%, transparent 70%)' }} />
                )}
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="font-heading text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full text-ink-void"
                      style={{ background: colors.amber.brand }}>{plan.badge}</span>
                  </div>
                )}

                <div className="mb-4 pt-2">
                  <p className="font-heading font-bold text-text-muted text-xs uppercase tracking-widest mb-2">{plan.name}</p>
                  <p className="font-heading font-black text-text-primary" style={{ fontSize: 40 }}>{plan.price}</p>
                  <p className="font-body text-sm text-text-muted">{plan.period}</p>
                </div>

                <div className="rounded-lg px-3 py-2 mb-5"
                  style={{ background: colors.amber.faint, border: `1px solid ${colors.border.amber}` }}>
                  <p className="font-heading font-bold text-xs text-amber-brand">{plan.wordRange}</p>
                  <p className="font-body text-xs text-text-muted">{plan.pricePerWord}</p>
                </div>

                <ul className="space-y-2.5 flex-1 mb-7">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span className="w-4 h-4 rounded-full flex items-center justify-center mt-0.5 shrink-0"
                        style={{ background: colors.emerald.pale }}>
                        <Check size={10} style={{ color: colors.emerald.brand }} />
                      </span>
                      <span className="font-body text-sm text-text-secondary">{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/contact?service=CaaS Retainer`}
                  className={`block text-center w-full font-heading font-bold h-11 leading-[44px] rounded-lg text-sm transition-colors ${
                    plan.featured
                      ? 'bg-amber-brand hover:bg-amber-burn text-ink-void'
                      : 'bg-transparent border text-text-primary hover:bg-amber-faint'
                  }`}
                  style={!plan.featured ? { borderColor: colors.border.amber } : {}}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center font-body text-sm text-text-muted">
            Need a custom volume? <Link href="/contact" className="text-amber-brand hover:underline">Talk to us →</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
