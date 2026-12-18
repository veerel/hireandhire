'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Check } from 'lucide-react';
import { colors } from '@/lib/theme';
import type { DbPackage } from '@/types';

const PPW_TIERS: DbPackage[] = [
  {
    id: 'ppw-standard', name: 'Standard', type: 'blog',
    price_display: '₹1.25', price_period: 'per word',
    is_featured: false, is_visible: true, badge_text: null, cta_text: 'Order Now', display_order: 0,
    features: [
      'Any content format',
      '3-stage quality review',
      '7-day delivery',
      '2 revision rounds',
      'No minimum order',
      'Delivery in Google Docs',
    ],
    created_at: new Date(), updated_at: new Date(),
  },
  {
    id: 'ppw-premium', name: 'Premium', type: 'blog',
    price_display: '₹1.50', price_period: 'per word',
    is_featured: true, is_visible: true, badge_text: 'Best Quality', cta_text: 'Start Writing', display_order: 1,
    features: [
      'Any content format',
      '3-stage quality review',
      '5-day priority delivery',
      'Unlimited revisions',
      'Senior writer assigned',
      'Strategy support included',
      'Delivery in Google Docs or CMS',
    ],
    created_at: new Date(), updated_at: new Date(),
  },
  {
    id: 'ppw-volume', name: 'Volume', type: 'blog',
    price_display: '₹1.00', price_period: 'per word',
    is_featured: false, is_visible: true, badge_text: null, cta_text: 'Talk to Us', display_order: 2,
    features: [
      'Any content format',
      '3-stage quality review',
      '5 days per 5,000 words',
      'Unlimited revisions',
      'Dedicated writer team',
      'White-label available',
    ],
    created_at: new Date(), updated_at: new Date(),
  },
];

// Tab-specific plan helper config
const PLAN_HELPERS = {
  blog: {
    title: 'Not sure which blog plan?',
    questions: [
      { q: 'How many blogs do you publish per month?',   opts: ['1–3 blogs', '4–8 blogs', '10+ blogs'] },
      { q: 'What word count do you need per article?',   opts: ['~1,500 words', '~2,000 words', '2,500+ words'] },
      { q: 'Do you need a dedicated writer?',            opts: ['Not essential', 'Preferred', 'Absolutely yes'] },
    ],
    recs: [
      ['Starter Spark', 'Growth Engine',    'Authority Builder'],
      ['Starter Spark', 'Growth Engine',    'Authority Builder'],
      ['Growth Engine', 'Authority Builder','Authority Builder'],
    ],
  },
  caas: {
    title: 'Not sure which CaaS plan?',
    questions: [
      { q: 'How many words do you need monthly?',         opts: ['10,000–15,000 words', '20,000–25,000 words', 'Scalable / 25,000+'] },
      { q: 'What formats do you need?',                   opts: ['Mostly blogs', 'Multiple formats', 'All formats + white-label'] },
      { q: 'How often do you need strategy support?',     opts: ['Monthly check-in is fine', 'Weekly sync preferred', 'Full team + priority SLA'] },
    ],
    recs: [
      ['Starter Plus', 'Growth Deck',   'Authority Vault'],
      ['Starter Plus', 'Growth Deck',   'Authority Vault'],
      ['Growth Deck',  'Authority Vault','Authority Vault'],
    ],
  },
  ppw: {
    title: 'Not sure which PPW tier?',
    questions: [
      { q: 'What is your priority?',                     opts: ['Lowest cost per word', 'Best quality output', 'High volume with savings'] },
      { q: 'How quickly do you need delivery?',          opts: ['7 days is fine', '5-day priority', 'Large order, flexible timeline'] },
      { q: 'Do you need a senior writer?',               opts: ['Standard writer is fine', 'Yes, senior writer preferred', 'Need a full team'] },
    ],
    recs: [
      ['Standard', 'Premium', 'Volume'],
      ['Standard', 'Premium', 'Volume'],
      ['Standard', 'Premium', 'Volume'],
    ],
  },
};

const TAB_INFO = {
  blog: {
    title: 'How Blog Packages work',
    body: 'Fixed monthly packages — choose your volume, get a dedicated writer, and publish consistently. Keyword research and SEO structure included in every article.',
  },
  caas: {
    title: 'How CaaS Retainers work',
    body: 'One monthly brief. One dedicated writer. Guaranteed word volume across any format you need — blogs, web copy, emails, and more. Brief once, receive monthly.',
  },
  ppw: {
    title: 'How Pay Per Word works',
    body: 'No agency markup. No retainer. Every piece goes through our 3-stage quality review (Write → Edit → SEO-check) before delivery. Order any volume, any time.',
  },
};

interface Props {
  blogPackages: DbPackage[];
  caasPlans:    DbPackage[];
}

export default function PricingTabs({ blogPackages, caasPlans }: Props) {
  const searchParams  = useSearchParams();
  const hashTab       = searchParams.get('tab');
  const [tab, setTab] = useState<'blog' | 'caas' | 'ppw'>(
    hashTab === 'caas' ? 'caas' : hashTab === 'ppw' ? 'ppw' : 'blog'
  );
  const [helperAnswers, setHelperAnswers] = useState<number[]>([]);
  const [recommendation, setRecommendation] = useState('');

  const helper = PLAN_HELPERS[tab];

  useEffect(() => {
    setHelperAnswers([]);
    setRecommendation('');
  }, [tab]);

  useEffect(() => {
    if (helperAnswers.length === helper.questions.length) {
      const idx = Math.round(helperAnswers.reduce((a, b) => a + b, 0) / helperAnswers.length);
      setRecommendation(helper.recs[Math.min(idx, 2)][Math.min(idx, 2)]);
    }
  }, [helperAnswers, helper]);

  const plans = tab === 'blog' ? blogPackages : tab === 'caas' ? caasPlans : PPW_TIERS;

  function PlanCard({ plan }: { plan: DbPackage }) {
    const featured = Boolean(plan.is_featured);
    return (
      <div
        className="card-hover relative rounded-2xl p-8 flex flex-col"
        style={{
          background: featured ? colors.ink.raised : colors.ink.base,
          border:     `1px solid ${featured ? colors.amber.brand : colors.border.amber}`,
          boxShadow:  featured ? `0 0 60px ${colors.amber.glow}` : 'none',
        }}
      >
        {featured && (
          <div className="hover-keep absolute inset-0 rounded-2xl pointer-events-none"
            style={{ background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${colors.amber.faint} 0%, transparent 70%)` }} />
        )}
        {plan.badge_text && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <span className="hover-keep font-heading text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full text-on-brand-text ring-2 ring-on-brand-text"
              style={{ background: colors.amber.brand }}>{plan.badge_text}</span>
          </div>
        )}
        <div className="mb-5 pt-2">
          <p className="font-heading font-bold text-text-muted text-xs uppercase tracking-widest mb-2">{plan.name}</p>
          <p className="font-heading font-black text-text-primary" style={{ fontSize: 40 }}>{plan.price_display}</p>
          <p className="font-body text-sm text-text-muted">{plan.price_period}</p>
        </div>
        <ul className="space-y-2.5 flex-1 mb-7">
          {(plan.features ?? []).map((f) => (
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
          href={`/contact?service=${tab === 'blog' ? 'Blog Writing' : tab === 'caas' ? 'CaaS Retainer' : 'Pay Per Word'}`}
          className={`block text-center w-full font-heading font-bold h-11 leading-[44px] rounded-lg text-sm transition-colors ${
            featured
              ? 'bg-amber-brand hover:bg-amber-burn text-ink-void'
              : 'bg-transparent border text-text-primary hover:bg-amber-faint'
          }`}
          style={!featured ? { borderColor: colors.border.amber } : {}}>
          {plan.cta_text}
        </Link>
      </div>
    );
  }

  const info = TAB_INFO[tab];

  return (
    <>
      {/* Tab toggle */}
      <div className="sticky top-16 z-40 border-b border-ink-border bg-ink-void/90 backdrop-blur-md">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12 py-4 flex gap-3">
          {([
            { key: 'blog', label: 'Blog Packages' },
            { key: 'caas', label: 'CaaS Plans' },
            { key: 'ppw',  label: 'Pay Per Word' },
          ] as const).map((t) => (
            <button key={t.key} onClick={() => setTab(t.key)}
              className="font-heading text-sm font-bold px-5 py-2.5 rounded-lg transition-all"
              style={{
                background: tab === t.key ? colors.amber.brand : 'transparent',
                color:      tab === t.key ? colors.ink.void : colors.text.muted,
                border:     `1px solid ${tab === t.key ? colors.amber.brand : colors.ink.border}`,
              }}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Plans */}
      <section className="py-16 bg-ink-void">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          {/* Info box — shown for all tabs */}
          <div className="mb-8 rounded-xl border p-5"
            style={{ background: colors.amber.faint, borderColor: colors.border.amber }}>
            <p className="font-heading font-bold text-sm text-amber-brand mb-1">{info.title}</p>
            <p className="font-body text-sm text-text-secondary">{info.body}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => <PlanCard key={plan.id} plan={plan} />)}
          </div>

          {tab === 'blog' && (
            <p className="mt-6 font-body text-sm text-text-muted text-center">
              Need one-off articles?{' '}
              <button onClick={() => setTab('ppw')} className="text-amber-brand hover:underline">
                See Pay Per Word pricing →
              </button>
            </p>
          )}
          {tab === 'caas' && (
            <p className="mt-6 font-body text-sm text-text-muted text-center">
              Want to understand CaaS first?{' '}
              <Link href="/caas" className="text-amber-brand hover:underline">Read the CaaS guide →</Link>
            </p>
          )}
          {tab === 'ppw' && (
            <p className="mt-6 font-body text-sm text-text-muted text-center">
              Publishing more than 20,000 words/month?{' '}
              <button onClick={() => setTab('caas')} className="text-amber-brand hover:underline">
                A CaaS retainer at ₹0.85/word will cost less →
              </button>
            </p>
          )}
        </div>
      </section>

      {/* Tab-specific Plan helper */}
      <section className="py-16 bg-ink-void">
        <div className="max-w-[760px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            {helper.title}
          </p>
          <h2 className="font-display font-black text-text-primary mb-8"
            style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
            Answer 3 questions.
          </h2>
          <div className="space-y-6">
            {helper.questions.map((item, qi) => (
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
    </>
  );
}
