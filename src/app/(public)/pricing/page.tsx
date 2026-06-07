'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Check } from 'lucide-react';
import { Suspense } from 'react';
import { colors } from '@/lib/theme';

const BLOG_PACKAGES = [
  {
    name:     'Starter Spark',
    price:    '₹4,599',
    period:   'per month',
    featured: false,
    badge:    null,
    cta:      'Get Started',
    desc:     '4 SEO blogs/month',
    features: [
      '4 SEO blogs/month',
      '1,500 words per blog',
      'Keyword research included',
      '2 revision rounds',
      '7-day delivery SLA',
    ],
  },
  {
    name:     'Growth Engine',
    price:    '₹7,499',
    period:   'per month',
    featured: true,
    badge:    'Most Popular',
    cta:      'Start Growing',
    desc:     '6–8 SEO blogs/month',
    features: [
      '6–8 SEO blogs/month',
      '2,000 words per blog',
      'Full content strategy',
      'Unlimited revisions',
      '5-day SLA',
      'Dedicated writer',
    ],
  },
  {
    name:     'Authority Builder',
    price:    '₹10,499',
    period:   'per month',
    featured: false,
    badge:    null,
    cta:      'Build Authority',
    desc:     '10–12 SEO blogs/month',
    features: [
      '10–12 SEO blogs/month',
      '2,500 words per blog',
      'Full content strategy',
      'Unlimited revisions',
      '5-day SLA',
      'Dedicated writer',
      'Monthly SEO report',
    ],
  },
];

const CAAS_PLANS = [
  {
    name:     'Starter Plus',
    price:    '₹13,499',
    period:   'per month',
    featured: false,
    badge:    null,
    cta:      'Get Started',
    desc:     '10,000–15,000 words/mo',
    features: [
      '10,000–15,000 words/month',
      'All formats',
      'Dedicated writer',
      'Unlimited revisions',
      '7-day SLA',
      'Monthly brief call',
    ],
  },
  {
    name:     'Growth Deck',
    price:    '₹21,999',
    period:   'per month',
    featured: true,
    badge:    'Most Popular',
    cta:      'Start Growing',
    desc:     '20,000–25,000 words/mo',
    features: [
      '20,000–25,000 words/month',
      'All formats',
      'Dedicated senior writer',
      'Unlimited revisions',
      '5-day SLA',
      'Weekly strategy sync',
    ],
  },
  {
    name:     'Growth Vault',
    price:    '₹27,999',
    period:   'per month',
    featured: false,
    badge:    null,
    cta:      'Talk to Us',
    desc:     'Scalable volume',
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

const FULL_COMPARISON = [
  { feature: 'Word volume',           starter: '4 blogs/mo',  growth: '6–8 blogs/mo', authority: '10–12 blogs/mo', caasS: '10–15K words',   caasG: '20–25K words',  caasV: 'Scalable' },
  { feature: 'Formats',               starter: 'Blogs only',  growth: 'Blogs only',   authority: 'Blogs only',     caasS: 'All formats',    caasG: 'All formats',   caasV: 'All + white-label' },
  { feature: 'Dedicated writer',      starter: '✗',           growth: '✓',            authority: '✓',              caasS: '✓',              caasG: '✓',             caasV: 'Team (2)' },
  { feature: 'Revision rounds',       starter: '2',           growth: 'Unlimited',    authority: 'Unlimited',      caasS: 'Unlimited',      caasG: 'Unlimited',     caasV: 'Unlimited' },
  { feature: 'Delivery SLA',          starter: '7 days',      growth: '5 days',       authority: '5 days',         caasS: '7 days',         caasG: '5 days',        caasV: '48 hrs' },
  { feature: 'Strategy session',      starter: '✗',           growth: '✗',            authority: '✓',              caasS: '✓',              caasG: '✓',             caasV: '✓' },
  { feature: 'White-label',           starter: '✗',           growth: '✗',            authority: '✗',              caasS: '✗',              caasG: '✗',             caasV: '✓' },
];

const PLAN_HELPER = [
  { q: 'How often do you publish?',    opts: ['< 4× / month', '4–8× / month', '8+ / month or daily'] },
  { q: 'What type of content?',        opts: ['Blogs only', 'Mix of formats', 'Heavy volume, multiple formats'] },
  { q: 'White-label / reselling?',     opts: ['No', 'Maybe', 'Yes — I need white-label'] },
];

const HELPER_RECS = [
  ['Starter Spark', 'Growth Engine',   'Growth Deck'],
  ['Starter Spark', 'Growth Engine',   'Growth Vault'],
  ['Growth Engine', 'Authority Builder','Growth Vault'],
];

function PricingContent() {
  const searchParams = useSearchParams();
  const hashTab = searchParams.get('tab');
  const [tab, setTab]             = useState<'blog' | 'caas'>(hashTab === 'caas' ? 'caas' : 'blog');
  const [helperAnswers, setHelperAnswers] = useState<number[]>([]);
  const [recommendation, setRecommendation] = useState('');

  useEffect(() => {
    if (helperAnswers.length === PLAN_HELPER.length) {
      const idx = Math.round(helperAnswers.reduce((a, b) => a + b, 0) / helperAnswers.length);
      setRecommendation(HELPER_RECS[Math.min(idx, 2)][Math.min(idx, 2)]);
    }
  }, [helperAnswers]);

  const plans = tab === 'blog' ? BLOG_PACKAGES : CAAS_PLANS;

  function PlanCard({ plan }: { plan: typeof plans[number] }) {
    return (
      <div
        className="relative rounded-2xl p-8 flex flex-col"
        style={{
          background: plan.featured ? colors.ink.raised : colors.ink.base,
          border:     `1px solid ${plan.featured ? colors.amber.brand : colors.border.amber}`,
          boxShadow:  plan.featured ? '0 0 60px rgba(232,148,26,0.10)' : 'none',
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
        <div className="mb-5 pt-2">
          <p className="font-heading font-bold text-text-muted text-xs uppercase tracking-widest mb-2">{plan.name}</p>
          <p className="font-heading font-black text-text-primary" style={{ fontSize: 40 }}>{plan.price}</p>
          <p className="font-body text-sm text-text-muted">{plan.period}</p>
          <p className="font-body text-xs text-amber-brand mt-1">{plan.desc}</p>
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
          href={`/contact?service=${tab === 'blog' ? 'Blog Writing' : 'CaaS Retainer'}`}
          className={`block text-center w-full font-heading font-bold h-11 leading-[44px] rounded-lg text-sm transition-colors ${
            plan.featured
              ? 'bg-amber-brand hover:bg-amber-burn text-ink-void'
              : 'bg-transparent border text-text-primary hover:bg-amber-faint'
          }`}
          style={!plan.featured ? { borderColor: colors.border.amber } : {}}>
          {plan.cta}
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ink-void">
      {/* Hero */}
      <section className="pt-28 pb-12 bg-ink-deep border-b border-ink-border">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Transparent Pricing
          </p>
          <h1
            className="font-display font-black text-text-primary leading-tight mb-4"
            style={{ fontSize: 'clamp(34px, 4.5vw, 60px)' }}
          >
            Simple, honest pricing.
          </h1>
          <p className="font-body text-lg text-text-secondary max-w-xl">
            No hidden fees, no lock-in contracts. Pay month-to-month, upgrade or downgrade anytime.
          </p>
        </div>
      </section>

      {/* Tab toggle */}
      <div className="sticky top-16 z-40 border-b border-ink-border bg-ink-void/90 backdrop-blur-md">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12 py-4 flex gap-3">
          {(['blog', 'caas'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="font-heading text-sm font-bold px-6 py-2.5 rounded-lg transition-all"
              style={{
                background: tab === t ? colors.amber.brand : 'transparent',
                color:      tab === t ? colors.ink.void : colors.text.muted,
                border:     `1px solid ${tab === t ? colors.amber.brand : colors.ink.border}`,
              }}
            >
              {t === 'blog' ? 'Blog Packages' : 'CaaS Plans'}
            </button>
          ))}
        </div>
      </div>

      {/* Plans */}
      <section className="py-16 bg-ink-void">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => <PlanCard key={plan.name} plan={plan} />)}
          </div>

          {tab === 'blog' && (
            <p className="mt-6 font-body text-sm text-text-muted text-center">
              Need one-off articles? <Link href="/contact" className="text-amber-brand hover:underline">Ask about per-article pricing →</Link>
            </p>
          )}
          {tab === 'caas' && (
            <p className="mt-6 font-body text-sm text-text-muted text-center">
              Want to understand CaaS first?{' '}
              <Link href="/caas" className="text-amber-brand hover:underline">Read the CaaS guide →</Link>
            </p>
          )}
        </div>
      </section>

      {/* Full comparison table */}
      <section className="py-16 bg-ink-deep border-y border-ink-border">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12 overflow-x-auto">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Full Comparison
          </p>
          <h2 className="font-display font-black text-text-primary mb-8"
            style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
            All plans, all features.
          </h2>
          <table className="w-full min-w-[700px]">
            <thead>
              <tr style={{ background: colors.ink.raised }}>
                <th className="px-4 py-3 text-left font-heading text-[10px] font-bold uppercase tracking-widest text-text-muted w-32">Feature</th>
                <th className="px-3 py-3 text-center font-heading text-[10px] font-bold uppercase tracking-widest text-text-muted">Starter Spark</th>
                <th className="px-3 py-3 text-center font-heading text-[10px] font-bold uppercase tracking-widest text-text-muted">Growth Engine</th>
                <th className="px-3 py-3 text-center font-heading text-[10px] font-bold uppercase tracking-widest text-text-muted">Authority</th>
                <th className="px-3 py-3 text-center font-heading text-[10px] font-bold uppercase tracking-widest text-amber-brand/70">Starter Plus</th>
                <th className="px-3 py-3 text-center font-heading text-[10px] font-bold uppercase tracking-widest text-amber-brand/70">Growth Deck</th>
                <th className="px-3 py-3 text-center font-heading text-[10px] font-bold uppercase tracking-widest text-amber-brand/70">Growth Vault</th>
              </tr>
            </thead>
            <tbody>
              {FULL_COMPARISON.map((row, i) => (
                <tr key={row.feature} className="border-t"
                  style={{ borderColor: colors.ink.border, background: i % 2 === 0 ? colors.ink.void : colors.ink.base }}>
                  <td className="px-4 py-3 font-body text-xs text-text-muted">{row.feature}</td>
                  {[row.starter, row.growth, row.authority, row.caasS, row.caasG, row.caasV].map((val, j) => (
                    <td key={j} className="px-3 py-3 text-center font-body text-xs text-text-secondary">
                      {val === '✓' ? <Check size={13} className="mx-auto" style={{ color: colors.emerald.brand }} /> : val === '✗' ? <span className="text-text-muted">—</span> : val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Plan helper */}
      <section className="py-16 bg-ink-void">
        <div className="max-w-[760px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Not sure which plan?
          </p>
          <h2 className="font-display font-black text-text-primary mb-8"
            style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
            Answer 3 questions.
          </h2>
          <div className="space-y-6">
            {PLAN_HELPER.map((item, qi) => (
              <div key={item.q}>
                <p className="font-body text-sm text-text-secondary mb-3">{qi + 1}. {item.q}</p>
                <div className="flex flex-wrap gap-2">
                  {item.opts.map((opt, oi) => (
                    <button key={opt}
                      onClick={() => {
                        const next = [...helperAnswers];
                        next[qi] = oi;
                        setHelperAnswers(next);
                        setRecommendation('');
                      }}
                      className="font-heading text-xs font-bold px-4 py-2 rounded-lg transition-all"
                      style={{
                        background: helperAnswers[qi] === oi ? colors.amber.brand : 'transparent',
                        color:      helperAnswers[qi] === oi ? colors.ink.void : colors.text.muted,
                        border:     `1px solid ${helperAnswers[qi] === oi ? colors.amber.brand : colors.ink.border}`,
                      }}>
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {recommendation && (
            <div className="mt-8 rounded-xl border p-6"
              style={{ background: colors.amber.faint, borderColor: colors.border.amber }}>
              <p className="font-heading text-xs font-bold uppercase tracking-widest text-amber-brand mb-1">
                Our recommendation
              </p>
              <p className="font-display font-black text-2xl text-text-primary mb-3">{recommendation}</p>
              <Link href="/contact"
                className="inline-flex items-center font-heading font-bold text-sm bg-amber-brand hover:bg-amber-burn text-ink-void h-10 px-5 rounded-lg transition-colors">
                Get Started →
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default function PricingPage() {
  return (
    <Suspense>
      <PricingContent />
    </Suspense>
  );
}
