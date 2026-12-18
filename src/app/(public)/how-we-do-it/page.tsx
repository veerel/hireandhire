import Link from 'next/link';
import { Check, ArrowRight, Clock, FileText, Search, Rocket, Zap } from 'lucide-react';
import type { Metadata } from 'next';
import { colors } from '@/lib/theme';
import DeliverySlideshow from './DeliverySlideshow';
import { innerPageMetadata } from '@/lib/seo';

export const metadata: Metadata = innerPageMetadata['how-we-do-it'];

const STEPS = [
  {
    number: '01',
    icon: FileText,
    title: 'Submit Brief',
    subtitle: '3-minute intake form',
    description:
      'Fill in our structured intake form — your topic, target audience, keywords, tone, and any references. It takes under 3 minutes and gives us everything we need.',
    clientProvides: ['Topic & target keyword', 'Audience persona', 'Tone preferences', 'Any competitor links'],
    weDeliver:      ['Confirmation + assigned writer', 'Brief clarification within 2 hours if needed'],
    timeline:       'Day 0',
  },
  {
    number: '02',
    icon: Search,
    title: 'We Research',
    subtitle: 'Keywords, SERP intent, competition',
    description:
      'Our writer researches search intent, top-ranking pages, semantic keywords, and your competitors. We build an outline before writing a single word.',
    clientProvides: ['Nothing — we handle this phase entirely'],
    weDeliver:      ['SERP intent analysis', 'Content outline (on request)', 'Keyword mapping'],
    timeline:       'Day 1–2',
  },
  {
    number: '03',
    icon: Clock,
    title: 'Draft Delivered',
    subtitle: 'SEO-ready, within SLA',
    description:
      'Your SEO-optimised draft lands in your inbox — formatted with H2/H3, meta title, meta description, and focus keyword placement. Ready to review.',
    clientProvides: ['Review + feedback for revisions'],
    weDeliver:      ['Full draft', 'Meta title + description', 'Internal link suggestions'],
    timeline:       'Day 3–5',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Publish & Rank',
    subtitle: 'Go live, monitor, iterate',
    description:
      'Once approved, you publish. We track rankings on request and flag opportunities to refresh or expand content as the algorithm evolves.',
    clientProvides: ['Final approval', 'Publish the content'],
    weDeliver:      ['Post-publish checklist', 'Ranking check (on request)', 'Update suggestions over time'],
    timeline:       'Day 6+',
  },
];

const BRIEF_CHECKLIST = [
  'Target keyword and 2–3 secondary keywords',
  'Audience — who are they, what do they know?',
  'Tone — formal, conversational, technical?',
  'Word count target or competitor benchmark',
  'Internal links to include',
  'Any factual data you want referenced',
];

const REVISION_POINTS = [
  'Starter plans include 2 revision rounds per piece.',
  'Growth and CaaS plans have unlimited revisions.',
  'Revisions must be requested within 7 days of delivery.',
  'Structural rewrites (new angle/topic) count as a new order.',
];

export default function HowWeDoItPage() {
  return (
    <div className="min-h-screen bg-ink-void">
      {/* Hero */}
      <section className="pt-28 pb-16 bg-ink-deep border-b border-ink-border">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Our Process
          </p>
          <h1
            className="font-display font-black text-text-primary leading-tight mb-4"
            style={{ fontSize: 'clamp(34px, 4.5vw, 60px)' }}
          >
            From brief to published{' '}
            <span className="text-amber-brand italic">in days.</span>
          </h1>
          <p className="font-body text-lg text-text-secondary max-w-xl">
            No agency runaround. A clear 4-step process that gets SEO content from your brief
            to your CMS — fast, structured, and ready to rank.
          </p>
        </div>
      </section>

      {/* 4-step process */}
      <section className="py-24 bg-ink-void">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <div className="space-y-6">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="card-hover rounded-2xl border p-8 grid grid-cols-1 lg:grid-cols-5 gap-8"
                  style={{ background: colors.ink.raised, borderColor: colors.ink.border }}
                >
                  {/* Left */}
                  <div className="lg:col-span-2 flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <span
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                        style={{ background: colors.amber.faint, border: `1px solid ${colors.border.amber}` }}
                      >
                        <Icon size={18} style={{ color: colors.amber.brand }} />
                      </span>
                      <span className="font-heading text-xs font-bold text-text-muted uppercase tracking-widest">
                        Step {step.number}
                      </span>
                    </div>
                    <div>
                      <h2 className="font-display font-black text-2xl text-text-primary mb-1">{step.title}</h2>
                      <p className="font-body text-sm text-amber-brand">{step.subtitle}</p>
                    </div>
                    <p className="font-body text-sm text-text-secondary leading-relaxed">{step.description}</p>
                    <span
                      className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-text-muted border rounded-full px-3 py-1 w-fit"
                      style={{ borderColor: colors.ink.border }}
                    >
                      <Clock size={11} /> {step.timeline}
                    </span>
                  </div>

                  {/* Right */}
                  <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <p className="font-heading text-[10px] font-bold uppercase tracking-widest text-text-muted mb-3">
                        You provide
                      </p>
                      <ul className="space-y-2">
                        {step.clientProvides.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="w-4 h-4 rounded-full flex items-center justify-center mt-0.5 shrink-0"
                              style={{ background: colors.navy.brand }}>
                              <ArrowRight size={9} style={{ color: colors.navy.pale }} />
                            </span>
                            <span className="font-body text-sm text-text-secondary">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-heading text-[10px] font-bold uppercase tracking-widest text-text-muted mb-3">
                        We deliver
                      </p>
                      <ul className="space-y-2">
                        {step.weDeliver.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="w-4 h-4 rounded-full flex items-center justify-center mt-0.5 shrink-0"
                              style={{ background: colors.emerald.pale }}>
                              <Check size={9} style={{ color: colors.emerald.brand }} />
                            </span>
                            <span className="font-body text-sm text-text-secondary">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Priority upsell — HW-04 */}
      <section className="py-10 border-y border-ink-border" style={{ background: colors.amber.faint }}>
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: colors.amber.brand }}
            >
              <Zap size={20} style={{ color: colors.ink.void }} />
            </div>
            <div>
              <p className="font-heading font-black text-text-primary text-base mb-0.5">
                Skip the Queue — ₹499 add-on
              </p>
              <p className="font-body text-sm text-text-secondary max-w-lg">
                Need it faster? The priority add-on gets your brief assigned to a writer within the hour
                and moved to the top of the delivery queue. Same quality — significantly faster.
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 font-heading font-bold text-sm bg-amber-brand hover:bg-amber-burn text-ink-void h-11 px-6 rounded-lg transition-colors shrink-0"
          >
            Add Priority <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Delivery formats slideshow — HW-02 + HW-03 */}
      <DeliverySlideshow />

      {/* Brief checklist + Revision policy */}
      <section className="py-20 bg-ink-void">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Brief checklist */}
          <div>
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
              What makes a good brief
            </p>
            <h3 className="font-display font-black text-text-primary mb-6"
              style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
              The better your brief, the better our output.
            </h3>
            <ul className="space-y-3">
              {BRIEF_CHECKLIST.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center mt-0.5 shrink-0"
                    style={{ background: colors.amber.faint, border: `1px solid ${colors.border.amber}` }}>
                    <Check size={11} style={{ color: colors.amber.brand }} />
                  </span>
                  <span className="font-body text-sm text-text-secondary">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Revision policy */}
          <div>
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
              Revision Policy
            </p>
            <h3 className="font-display font-black text-text-primary mb-6"
              style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
              We make it right. Always.
            </h3>
            <ul className="space-y-3">
              {REVISION_POINTS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center mt-0.5 shrink-0"
                    style={{ background: colors.navy.brand + '33', border: `1px solid ${colors.navy.brand}` }}>
                    <Check size={11} style={{ color: colors.navy.brand }} />
                  </span>
                  <span className="font-body text-sm text-text-secondary">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="py-20 border-t border-ink-border" style={{ background: colors.amber.faint }}>
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12 text-center">
          <h2 className="font-display font-black text-text-primary mb-4"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
            Ready to get started?
          </h2>
          <p className="font-body text-text-secondary mb-8 max-w-md mx-auto">
            Submit a brief in 3 minutes and we&rsquo;ll have a writer assigned within the hour.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact"
              className="inline-flex items-center gap-2 font-heading font-bold text-sm bg-amber-brand hover:bg-amber-burn text-ink-void h-12 px-7 rounded-lg transition-colors">
              Start Writing → <ArrowRight size={15} />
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
