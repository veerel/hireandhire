import Link from 'next/link';
import { Check, ArrowRight, Zap, Users, Building2, Star, Globe, TrendingUp, BarChart2, BookOpen, Briefcase } from 'lucide-react';
import type { Metadata } from 'next';
import { query } from '@/lib/db';
import { colors } from '@/lib/theme';
import { innerPageMetadata } from '@/lib/seo';
import type { DbPackage, DbPackageFeature } from '@/types';

export const metadata: Metadata = innerPageMetadata['caas'];

const INCLUDED = [
  { label: 'Word quota',            desc: 'Guaranteed monthly word count across any formats you need.' },
  { label: 'All formats',           desc: 'Blogs, web copy, product descriptions, email sequences — all covered.' },
  { label: 'Dedicated writer',      desc: 'One writer learns your brand. Consistency, not chaos.' },
  { label: 'Unlimited revisions',   desc: 'Every CaaS plan includes unlimited revision rounds.' },
  { label: 'Monthly strategy call', desc: 'Review rankings, adjust topics, plan next month together.' },
  { label: 'SEO included',          desc: 'Keyword research, SERP analysis, and meta copy on every piece.' },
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
  { icon: Users,      title: 'Marketing Agencies',          desc: 'White-label content at scale. Serve more clients without hiring more writers. We stay invisible.' },
  { icon: Building2,  title: 'Corporates',                  desc: 'Replace the unpredictable freelancer mix with one reliable partner that knows your industry.' },
  { icon: Zap,        title: 'Web Builders & SaaS',         desc: 'Ship more content faster. Product pages, docs, and SEO blogs without context-switching.' },
  { icon: Star,       title: 'Sports Publications',         desc: 'Match reports, post-match analysis, and editorial delivered within 24 hours — on a fixed monthly arrangement.' },
  { icon: Globe,      title: 'SEO Agencies',                desc: 'Scale client content output without scaling your team. Consistent quality, predictable delivery, white-labelled.' },
  { icon: TrendingUp, title: 'Content-Heavy Startups',      desc: 'Early-stage companies building organic moats need volume and quality. CaaS gives you both without the hiring risk.' },
  { icon: BarChart2,  title: 'Investment & Finance Brands', desc: 'Monthly market commentary, investor-facing content, and sector analysis — on brief, on time, every month.' },
  { icon: BookOpen,   title: 'Study Abroad Consultants',    desc: 'Country guides, university profiles, and scholarship content refreshed each cycle — handled entirely by us.' },
  { icon: Briefcase,  title: 'Recruitment & Staffing',      desc: 'Employer brand content, candidate-facing blogs, and LinkedIn thought leadership at a fixed monthly cost.' },
];

async function getCaaSPlans(): Promise<DbPackage[]> {
  try {
    const [plans, features] = await Promise.all([
      query<DbPackage>("SELECT * FROM packages WHERE is_visible = true AND type = 'caas' ORDER BY display_order ASC"),
      query<DbPackageFeature>('SELECT * FROM package_features ORDER BY sort_order ASC'),
    ]);
    return plans.map((p) => ({
      ...p,
      features: features.filter((f) => f.package_id === p.id).map((f) => f.feature),
    }));
  } catch {
    return [];
  }
}

const COMPARISON = [
  { feature: 'Per-article pricing',           perArticle: true,  caas: false },
  { feature: 'Predictable monthly output',    perArticle: false, caas: true  },
  { feature: 'Dedicated writer',              perArticle: false, caas: true  },
  { feature: 'Priority SLA',                  perArticle: false, caas: true  },
  { feature: 'Strategy session',              perArticle: false, caas: true  },
  { feature: 'White-label ready',             perArticle: false, caas: true  },
  { feature: 'Best for one-off pieces',       perArticle: true,  caas: false },
  { feature: 'Best for ongoing content',      perArticle: false, caas: true  },
];

const CAAS_RIGHT_FOR = [
  'You publish content every month without fail',
  'You need multiple formats — not just blogs',
  'You want one writer who knows your brand deeply',
  'Briefing overhead is eating into your team\'s time',
  'You\'re an agency reselling content to clients',
  'You want predictable cost per word, not variable invoices',
];

const PER_ARTICLE_RIGHT_FOR = [
  'You have a one-off campaign or project',
  'Your publishing frequency is less than 4 pieces a month',
  'You\'re testing content before committing to a retainer',
  'Your content needs are seasonal, not consistent',
  'You only need a single format — no variety required',
];

export default async function CaaSPage() {
  const plans = await getCaaSPlans();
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
                className="card-hover rounded-xl border p-6 flex gap-4"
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
              <div key={step.num} className="card-hover rounded-xl border p-7 relative"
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

      {/* Who it's for — CS-01: expanded to 9 cards in scrollable grid */}
      <section className="py-20 bg-ink-void">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Who It&rsquo;s For
          </p>
          <h2 className="font-display font-black text-text-primary mb-10"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
            Built for teams that ship content regularly.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FOR_WHO.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card-hover rounded-xl border p-7"
                  style={{ background: colors.ink.raised, borderColor: colors.ink.border }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: colors.amber.faint, border: `1px solid ${colors.border.amber}` }}>
                    <Icon size={18} style={{ color: colors.amber.brand }} />
                  </div>
                  <h3 className="font-display font-bold text-lg text-text-primary mb-2">{item.title}</h3>
                  <p className="font-body text-sm text-text-secondary leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CaaS vs per-article — CS-02: renamed table row */}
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

      {/* CS-03 + CS-04: CaaS right-for-you / per-article right-for-you */}
      <section className="py-20 bg-ink-void">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* CaaS is right for you */}
          <div className="card-hover rounded-2xl border p-8"
            style={{ background: colors.ink.raised, borderColor: colors.border.amber }}>
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
              CaaS is right for you if…
            </p>
            <ul className="space-y-3">
              {CAAS_RIGHT_FOR.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center mt-0.5 shrink-0"
                    style={{ background: colors.emerald.pale }}>
                    <Check size={11} style={{ color: colors.emerald.brand }} />
                  </span>
                  <span className="font-body text-sm text-text-secondary leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact?service=CaaS Retainer"
              className="inline-flex items-center gap-2 font-heading font-bold text-sm bg-amber-brand hover:bg-amber-burn text-ink-void h-11 px-6 rounded-lg transition-colors mt-8"
            >
              Start My Retainer <ArrowRight size={14} />
            </Link>
          </div>

          {/* Per-article makes more sense if */}
          <div className="card-hover rounded-2xl border p-8"
            style={{ background: colors.ink.base, borderColor: colors.ink.border }}>
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-text-muted mb-4">
              Per-article makes more sense if…
            </p>
            <ul className="space-y-3">
              {PER_ARTICLE_RIGHT_FOR.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center mt-0.5 shrink-0"
                    style={{ background: colors.navy.brand + '33', border: `1px solid ${colors.navy.brand}` }}>
                    <Check size={11} style={{ color: colors.navy.brand }} />
                  </span>
                  <span className="font-body text-sm text-text-secondary leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-heading font-bold text-sm border text-text-primary hover:bg-amber-faint h-11 px-6 rounded-lg transition-colors mt-8"
              style={{ borderColor: colors.border.amber }}
            >
              Order Per Article <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* CaaS Plans */}
      <section className="py-24 bg-ink-deep border-t border-ink-border">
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
            {plans.map((plan) => {
              const featured = Boolean(plan.is_featured);
              return (
                <div
                  key={plan.id}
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

                  <div className="mb-4 pt-2">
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
                    href="/contact?service=CaaS Retainer"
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
            })}
          </div>

          <p className="mt-8 text-center font-body text-sm text-text-muted">
            Need a custom volume? <Link href="/contact" className="text-amber-brand hover:underline">Talk to us →</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
