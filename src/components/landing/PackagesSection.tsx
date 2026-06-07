'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Link from 'next/link';
import SectionWrapper, { FadeChild } from '@/components/shared/SectionWrapper';
import { animation, colors } from '@/lib/theme';

const PACKAGES = [
  {
    name: 'Starter', price: '₹9,999', period: 'per month',
    featured: false, badge: null, cta: 'Get Started',
    features: ['4 SEO blogs/mo', '1,500 words each', 'Keyword research', '2 revisions', '7-day delivery'],
  },
  {
    name: 'Growth', price: '₹24,999', period: 'per month',
    featured: true, badge: 'Most Popular', cta: 'Start Growing',
    features: ['12 SEO blogs/mo', '2,500 words each', 'Full content strategy', 'Unlimited revisions', '5-day SLA', 'Dedicated writer'],
  },
  {
    name: 'CaaS Enterprise', price: 'Custom', period: '',
    featured: false, badge: null, cta: 'Talk to Us',
    features: ['Unlimited requests', 'All formats', 'Dedicated team', 'White-label available', '48hr priority delivery', 'Monthly strategy call'],
  },
];

export default function PackagesSection() {
  return (
    <SectionWrapper id="packages" className="py-28" style={{ background: colors.ink.base }}>
      <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
        <FadeChild>
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">Packages</p>
          <h2 className="font-display font-black text-text-primary leading-tight mb-4" style={{ fontSize: 'clamp(34px, 4vw, 54px)' }}>
            Simple, transparent pricing.
          </h2>
          <p className="font-body text-lg text-text-secondary mb-12 max-w-xl">
            No hidden fees, no lock-in. Pick the plan that fits, upgrade or downgrade anytime.
          </p>
        </FadeChild>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PACKAGES.map((pkg, i) => (
            <motion.div key={pkg.name} variants={animation.fadeUp} transition={{ delay: i * 0.12 }}
              className="relative rounded-2xl p-8 flex flex-col"
              style={{
                background: pkg.featured ? colors.ink.raised : colors.ink.base,
                border: `1px solid ${pkg.featured ? colors.amber.brand : colors.border.amber}`,
                boxShadow: pkg.featured ? '0 0 60px rgba(232,148,26,0.12)' : 'none',
              }}>
              {pkg.featured && (
                <div className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(232,148,26,0.08) 0%, transparent 70%)' }} />
              )}
              {pkg.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="font-heading text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full text-ink-void"
                    style={{ background: colors.amber.brand }}>{pkg.badge}</span>
                </div>
              )}

              <div className="mb-6 pt-2">
                <p className="font-heading font-bold text-text-muted text-sm uppercase tracking-widest mb-2">{pkg.name}</p>
                <p className="font-heading font-black text-text-primary" style={{ fontSize: 42 }}>{pkg.price}</p>
                {pkg.period && <p className="font-body text-sm text-text-muted">{pkg.period}</p>}
              </div>

              <ul className="space-y-3 flex-1 mb-8">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5"
                      style={{ background: colors.emerald.pale }}>
                      <Check size={11} style={{ color: colors.emerald.brand }} />
                    </span>
                    <span className="font-body text-sm text-text-secondary">{f}</span>
                  </li>
                ))}
              </ul>

              <Link href="#contact"
                className={`block text-center w-full font-heading font-bold h-11 leading-[44px] rounded-lg text-sm transition-colors ${
                  pkg.featured
                    ? 'bg-amber-brand hover:bg-amber-burn text-ink-void'
                    : 'bg-transparent border text-text-primary hover:bg-amber-faint'
                }`}
                style={!pkg.featured ? { borderColor: colors.border.amber } : {}}>
                {pkg.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
