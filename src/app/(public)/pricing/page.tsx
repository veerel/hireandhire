import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import { query } from '@/lib/db';
import { colors } from '@/lib/theme';
import type { DbPackage, DbPackageFeature } from '@/types';
import PricingTabs from './PricingTabs';

export const metadata: Metadata = {
  title: 'Content Writing Pricing & Packages | HIRE n HIRE',
  description: 'Transparent blog writing packages, CaaS retainer plans, and pay-per-word pricing from HIRE n HIRE. No hidden fees, no lock-in.',
  alternates: { canonical: 'https://hireandhire.in/pricing' },
};

async function getPackages() {
  try {
    const [packages, features] = await Promise.all([
      query<DbPackage>('SELECT * FROM packages WHERE is_visible = true ORDER BY display_order ASC'),
      query<DbPackageFeature>('SELECT * FROM package_features ORDER BY sort_order ASC'),
    ]);
    const withFeatures = packages.map((p) => ({
      ...p,
      features: features.filter((f) => f.package_id === p.id).map((f) => f.feature),
    }));
    return {
      blogPackages: withFeatures.filter((p) => p.type === 'blog'),
      caasPlans:    withFeatures.filter((p) => p.type === 'caas'),
    };
  } catch {
    return { blogPackages: [], caasPlans: [] };
  }
}

const FULL_COMPARISON = [
  { feature: 'Word volume',          starter: '4 blogs/mo',  growth: '6–8 blogs/mo', authority: '10–12 blogs/mo', caasS: '10–15K words',   caasG: '20–25K words',  caasV: 'Scalable' },
  { feature: 'Formats',              starter: 'Blogs only',  growth: 'Blogs only',   authority: 'Blogs only',     caasS: 'All formats',    caasG: 'All formats',   caasV: 'All + white-label' },
  { feature: 'Dedicated writer',     starter: '✗',           growth: '✓',            authority: '✓',              caasS: '✓',              caasG: '✓',             caasV: 'Team (2)' },
  { feature: 'Revision rounds',      starter: '2',           growth: 'Unlimited',    authority: 'Unlimited',      caasS: 'Unlimited',      caasG: 'Unlimited',     caasV: 'Unlimited' },
  { feature: 'Delivery SLA',         starter: '7 days',      growth: '5 days',       authority: '5 days',         caasS: '7 days',         caasG: '5 days',        caasV: '48 hrs' },
  { feature: 'Strategy session',     starter: '✗',           growth: '✗',            authority: '✓',              caasS: '✓',              caasG: '✓',             caasV: '✓' },
  { feature: 'White-label',          starter: '✗',           growth: '✗',            authority: '✗',              caasS: '✗',              caasG: '✗',             caasV: '✓' },
];

export default async function PricingPage() {
  const { blogPackages, caasPlans } = await getPackages();

  return (
    <div className="min-h-screen bg-ink-void">
      {/* Hero */}
      <section className="pt-28 pb-12 bg-ink-deep border-b border-ink-border">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Transparent Pricing
          </p>
          <h1 className="font-display font-black text-text-primary leading-tight mb-4"
            style={{ fontSize: 'clamp(34px, 4.5vw, 60px)' }}>
            Simple, honest pricing.
          </h1>
          <p className="font-body text-lg text-text-secondary max-w-xl">
            No hidden fees, no lock-in contracts. Pay month-to-month, upgrade or downgrade anytime.
          </p>
        </div>
      </section>

      {/* Tabs + plans (client) */}
      <Suspense fallback={<div className="py-20 text-center font-body text-text-muted">Loading plans…</div>}>
        <PricingTabs blogPackages={blogPackages} caasPlans={caasPlans} />
      </Suspense>

      {/* Full comparison table */}
      <section className="py-16 bg-ink-deep border-y border-ink-border">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12 overflow-x-auto">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Full Comparison
          </p>
          <h2 className="font-display font-black text-text-primary mb-8"
            style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
            Blog & CaaS plans, all features.
          </h2>
          <table className="w-full min-w-[700px]">
            <thead>
              <tr style={{ background: colors.ink.raised }}>
                <th className="px-4 py-3 text-left font-heading text-[10px] font-bold uppercase tracking-widest text-text-muted w-32">Feature</th>
                {['Starter Spark', 'Growth Engine', 'Authority', 'Starter Plus', 'Growth Deck', 'Authority Vault'].map((h, i) => (
                  <th key={h} className="px-3 py-3 text-center font-heading text-[10px] font-bold uppercase tracking-widest"
                    style={{ color: i >= 3 ? colors.amber.brand + 'b3' : colors.text.muted }}>
                    {h}
                  </th>
                ))}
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
    </div>
  );
}
