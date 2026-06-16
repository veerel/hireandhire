import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import { colors } from '@/lib/theme';

import { innerPageMetadata } from '@/lib/seo';

export const metadata: Metadata = innerPageMetadata['services'];

const ALL_SERVICES = [
  {
    slug: 'blog-writing',
    name: 'Blog Writing',
    tagline: 'SEO-optimised blog articles that rank and convert.',
    tags: ['SEO', 'Long-form', 'Research'],
  },
  {
    slug: 'web-copywriting',
    name: 'Web Copywriting',
    tagline: 'Website copy that converts visitors into customers.',
    tags: ['Conversion', 'Brand voice', 'Landing pages'],
  },
  {
    slug: 'white-papers',
    name: 'White Papers & Reports',
    tagline: 'Long-form authority content that builds trust and generates leads.',
    tags: ['B2B', 'Authority', 'Lead magnets'],
  },
  {
    slug: 'product-descriptions',
    name: 'Product Descriptions',
    tagline: 'Concise, SEO-friendly product copy that sells.',
    tags: ['E-commerce', 'Scale', 'Conversion'],
  },
  {
    slug: 'email-linkedin',
    name: 'Email & LinkedIn Content',
    tagline: 'Sequences and posts that open conversations.',
    tags: ['Cold outreach', 'Nurture flows', 'Personal brand'],
  },
  {
    slug: 'seo-content',
    name: 'SEO Content',
    tagline: 'Keyword-driven content engineered to rank on page one.',
    tags: ['Technical SEO', 'Topical authority', 'SERP-first'],
  },
  {
    slug: 'case-studies',
    name: 'Case Studies',
    tagline: 'Proof-driven stories that turn clients into your best salespeople.',
    tags: ['B2B', 'Sales enablement', 'Trust'],
  },
  {
    slug: 'landing-pages',
    name: 'Landing Pages',
    tagline: 'Persuasive, conversion-optimised copy for every campaign.',
    tags: ['PPC', 'Conversion rate', 'CTA-focused'],
  },
  {
    slug: 'thought-leadership',
    name: 'Thought Leadership',
    tagline: 'Expert-level content that positions founders and brands as industry voices.',
    tags: ['Opinion pieces', 'LinkedIn', 'Brand authority'],
  },
  {
    slug: 'content-subscription',
    name: 'Content Subscription',
    tagline: 'Pay per word. No retainer. Flexible volume with 3-stage quality review.',
    tags: ['Pay per word', 'Flexible', 'No lock-in'],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-ink-void">
      {/* Hero */}
      <section className="pt-28 pb-16 bg-ink-deep border-b border-ink-border">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Our Services
          </p>
          <h1
            className="font-display font-black text-text-primary leading-tight mb-4"
            style={{ fontSize: 'clamp(34px, 4.5vw, 60px)' }}
          >
            Everything we write.{' '}
            <span className="text-amber-brand italic">All of it.</span>
          </h1>
          <p className="font-body text-lg text-text-secondary max-w-xl">
            From a single blog post to a full monthly content operation — we write it.
            Every format, every industry, every brief.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-20 bg-ink-void">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ALL_SERVICES.map((svc, i) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="group rounded-xl border p-7 flex flex-col hover:-translate-y-1 transition-transform duration-300"
                style={{ background: colors.ink.raised, borderColor: colors.ink.border }}
              >
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center mb-4 flex-shrink-0"
                  style={{ background: colors.amber.faint, border: `1px solid ${colors.border.amber}` }}
                >
                  <span className="font-heading text-xs font-black text-amber-brand">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <h2 className="font-display font-bold text-lg text-text-primary mb-2 group-hover:text-amber-brand transition-colors">
                  {svc.name}
                </h2>
                <p className="font-body text-sm text-text-secondary leading-relaxed flex-1 mb-5">
                  {svc.tagline}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {svc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-heading text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
                      style={{ background: colors.amber.faint, color: colors.text.amber }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span
                  className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-amber-brand group-hover:gap-2.5 transition-all"
                >
                  Learn more <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CaaS promo strip */}
      <section className="py-16 border-y border-ink-border" style={{ background: colors.ink.raised }}>
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-2">
              Need it all?
            </p>
            <h2
              className="font-display font-black text-text-primary mb-2"
              style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}
            >
              Content on autopilot with CaaS.
            </h2>
            <p className="font-body text-sm text-text-secondary max-w-lg">
              One retainer. All formats. Guaranteed monthly volume. Scale your content without scaling your team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/caas"
              className="inline-flex items-center gap-2 font-heading font-bold text-sm bg-amber-brand hover:bg-amber-burn text-ink-void h-12 px-7 rounded-lg transition-colors"
            >
              Explore CaaS <ArrowRight size={15} />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center font-heading font-bold text-sm border text-text-primary hover:bg-amber-faint h-12 px-7 rounded-lg transition-colors"
              style={{ borderColor: colors.border.amber }}
            >
              See Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-ink-border" style={{ background: colors.amber.faint }}>
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12 text-center">
          <h2
            className="font-display font-black text-text-primary mb-4"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}
          >
            Not sure what you need?
          </h2>
          <p className="font-body text-text-secondary mb-8 max-w-md mx-auto">
            Tell us your goal and we&rsquo;ll recommend the right service and package.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 font-heading font-bold text-sm bg-amber-brand hover:bg-amber-burn text-ink-void h-12 px-7 rounded-lg transition-colors"
          >
            Get a Free Consultation <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
