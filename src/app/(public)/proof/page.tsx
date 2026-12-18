import Link from 'next/link';
import { Star } from 'lucide-react';
import type { Metadata } from 'next';
import { query } from '@/lib/db';
import StatCounter from '@/components/shared/StatCounter';
import { colors } from '@/lib/theme';
import type { DbTestimonial } from '@/types';
import TestimonialCarousel from './TestimonialCarousel';

import { innerPageMetadata } from '@/lib/seo';

export const metadata: Metadata = innerPageMetadata['proof'];

const SERP_ENTRIES = [
  { keyword: 'Best Web Design Company in Chennai',          rank: '#1', delta: '+18' },
  { keyword: 'Best SEO Company in Chennai',                 rank: '#2', delta: '+14' },
  { keyword: 'Technical SEO Services',                      rank: '#1', delta: '+22' },
  { keyword: 'SEO for Manufacturers',                       rank: '#3', delta: '+11' },
  { keyword: 'Contract Staffing Vs Permanent Staffing',     rank: '#1', delta: '+34' },
  { keyword: 'Diet for a Healthy Heart',                    rank: '#1', delta: '+41' },
  { keyword: 'Benefits of Flexible Workspaces for ITES',   rank: '#1', delta: '+28' },
  { keyword: 'Best Time to Take Professional Bakery Courses', rank: '#1', delta: '+67' },
  { keyword: 'Career Opportunities in Baking and Pastry',  rank: '#2', delta: '+45' },
  { keyword: 'Staff Augmentation vs. In-House Hiring',      rank: '#1', delta: '+39' },
  { keyword: 'Common Injuries From Trips, Slips, and Falls', rank: '#1', delta: '+72' },
  { keyword: 'Heartburn vs. Heart Attack',                  rank: '#2', delta: '+58' },
  { keyword: 'ACL Tear vs Sprain vs Fracture',              rank: '#1', delta: '+44' },
  { keyword: 'Recruiting Trends 2025',                      rank: '#1', delta: '+47' },
  { keyword: 'AI Interview Tools',                          rank: '#2', delta: '+38' },
  { keyword: 'Hiring Strategies for Staffing Agency',       rank: '#1', delta: '+55' },
  { keyword: 'Candidate Retention Strategies',              rank: '#1', delta: '+43' },
  { keyword: 'Prevent Candidate Ghosting',                  rank: '#1', delta: '+29' },
  { keyword: 'Overcoming Recruitment Bias',                 rank: '#2', delta: '+36' },
  { keyword: 'Best Study Abroad Consultants in Chennai',    rank: '#1', delta: '+62' },
];

const INDUSTRIES = [
  { label: 'SaaS & Technology',        desc: 'B2B software brands scaling content to match product growth.' },
  { label: 'E-commerce',               desc: 'DTC and retail brands ranking categories and driving conversions.' },
  { label: 'Finance & Legal',          desc: 'Credibility-first content for regulated industries.' },
  { label: 'Marketing Agencies',       desc: 'White-label content delivered seamlessly at scale.' },
  { label: 'Healthcare & Wellness',    desc: 'Accurate, accessible content for health audiences.' },
  { label: 'Sports & Media',           desc: 'Match reports and editorial — often within 24 hours.' },
  { label: 'Education & Study Abroad', desc: 'University guides, scholarship content, and consultant resources.' },
  { label: 'Industrial & Manufacturing', desc: 'Technical writing that makes complex products approachable.' },
];

async function getTestimonials(): Promise<DbTestimonial[]> {
  try {
    return await query<DbTestimonial>(
      'SELECT * FROM testimonials WHERE is_visible = TRUE ORDER BY display_order ASC, created_at DESC'
    );
  } catch {
    return [];
  }
}

export default async function ProofPage() {
  const testimonials = await getTestimonials();

  const aggregateRating = testimonials.length > 0
    ? (testimonials.reduce((s, t) => s + t.rating, 0) / testimonials.length).toFixed(1)
    : '5.0';

  const ratingSchema = testimonials.length > 0 ? {
    '@context': 'https://schema.org',
    '@type':    'LocalBusiness',
    name:       'HIRE n HIRE',
    aggregateRating: {
      '@type':       'AggregateRating',
      ratingValue:   aggregateRating,
      reviewCount:   testimonials.length,
      bestRating:    '5',
      worstRating:   '1',
    },
  } : null;

  const displayTestimonials: DbTestimonial[] = testimonials.length === 0 ? ([
    { author_name: 'Nidhi Shetty',    author_role: 'Director',           author_company: 'Safety & Industrial Solutions', quote: 'Nithish has been a trusted content partner for the past three years, consistently delivering high-quality content with creativity and professionalism.', rating: 5 },
    { author_name: 'Gowtham K',       author_role: 'SEO Specialist',     author_company: 'Digital Marketing',            quote: 'Their content consistently ranks across search and AI platforms, delivering measurable improvements in visibility, traffic, and overall content performance.', rating: 5 },
    { author_name: 'Arul Parthiban V',author_role: 'Head of Performance', author_company: 'Digital Marketing & Ecommerce', quote: 'Hire & Hire delivered over 50 high-quality blog articles that significantly strengthened our content presence.', rating: 5 },
  ] as Omit<DbTestimonial, 'id' | 'avatar_initials' | 'is_visible' | 'display_order' | 'created_at'>[]).map((t) => ({
    ...t,
    id: t.author_name,
    avatar_initials: t.author_name.slice(0, 2).toUpperCase(),
    is_visible: true,
    display_order: 0,
    created_at: new Date(),
  })) : testimonials;

  return (
    <div className="min-h-screen bg-ink-void">
      {ratingSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ratingSchema) }} />
      )}

      {/* Hero */}
      <section className="pt-28 pb-16 bg-ink-deep border-b border-ink-border">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Client Results
          </p>
          <h1 className="font-display font-black text-text-primary leading-tight mb-4"
            style={{ fontSize: 'clamp(34px, 4.5vw, 60px)' }}>
            First page,{' '}
            <span className="text-amber-brand italic">every time.</span>
          </h1>
          <p className="font-body text-lg text-text-secondary max-w-xl mb-10">
            Rankings don&rsquo;t lie. Here&rsquo;s what happened after clients started publishing
            with HIRE n HIRE.
          </p>
          {/* Stats strip — PF-01: Words delivered → Websites ranked */}
          <div className="flex flex-wrap gap-10 md:gap-16">
            <StatCounter end={500}  suffix="+" label="Websites ranked"   numberClassName="text-3xl md:text-4xl" />
            <StatCounter end={150}  suffix="+" label="Happy clients"     numberClassName="text-3xl md:text-4xl" />
            <StatCounter end={312}  suffix="%" label="Avg ranking lift"  numberClassName="text-3xl md:text-4xl" />
          </div>
        </div>
      </section>

      {/* SERP gallery — PF-02: expanded to 10 cards */}
      <section className="py-20 bg-ink-void">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            SERP Results
          </p>
          <h2 className="font-display font-black text-text-primary mb-3"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
            Rankings our clients hit.
          </h2>
          <p className="font-body text-text-secondary mb-10 max-w-xl">
            Client domains blurred for confidentiality. Position data from Google Search Console.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERP_ENTRIES.map((entry, i) => (
              <div
                key={i}
                className="card-hover group rounded-xl border p-5 overflow-hidden relative cursor-default"
                style={{ background: colors.ink.raised, borderColor: colors.ink.border }}
              >
                {/* Position badge — always visible */}
                <div className="absolute top-3 right-3">
                  <span
                    className="font-heading font-black text-sm px-2.5 py-1 rounded-full"
                    style={{ background: colors.emerald.brand, color: colors.onBrand.text }}
                  >
                    {entry.rank}
                  </span>
                </div>

                {/* Blurred section — keyword revealed on hover */}
                <div className="filter blur-sm group-hover:blur-none transition-all duration-500">
                  <p className="font-body text-xs text-text-muted mb-2">google.com &rsaquo; client domain</p>
                  <div className="w-3/4 h-3 rounded bg-ink-border mb-3" />
                  <p className="font-body text-sm font-medium text-text-primary line-clamp-2 leading-snug pr-8">
                    &ldquo;{entry.keyword}&rdquo;
                  </p>
                  <div className="w-full h-2 rounded bg-ink-border mt-3 mb-1" />
                  <div className="w-2/3 h-2 rounded bg-ink-border" />
                </div>

                {/* Delta — always visible */}
                <div className="mt-3 pt-3 border-t border-ink-border">
                  <p className="font-heading text-xs font-bold" style={{ color: colors.emerald.brand }}>
                    ↑{entry.delta} positions
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 font-body text-xs text-text-muted text-center">
            Hover cards to reveal keywords · Client identities protected
          </p>

          {/* AI ranking note + CTA */}
          <div className="mt-10 rounded-xl border p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
            style={{ background: colors.amber.faint, borderColor: colors.border.amber }}>
            <div>
              <p className="font-heading font-bold text-sm text-text-primary mb-1">
                Also ranking on ChatGPT, Perplexity & Google AI Overviews.
              </p>
              <p className="font-body text-sm text-text-secondary">
                Blog, service page — we don&rsquo;t care. We&rsquo;ll get it on the first page.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 inline-flex items-center font-heading font-bold text-sm bg-amber-brand hover:bg-amber-burn text-ink-void h-11 px-6 rounded-lg transition-colors whitespace-nowrap"
            >
              Start Writing →
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials — PF-03: looping carousel */}
      <section className="py-20 bg-ink-deep border-y border-ink-border">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Testimonials
          </p>
          <h2 className="font-display font-black text-text-primary mb-10"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
            What our clients say.
          </h2>
          <TestimonialCarousel testimonials={displayTestimonials} />
        </div>
      </section>

      {/* Industry breakdown — PF-04: industry grid, no percentage bars */}
      <section className="py-20 bg-ink-void">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Industries We Serve
          </p>
          <h2 className="font-display font-black text-text-primary mb-10"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
            Who we write for.
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {INDUSTRIES.map((ind) => (
              <div key={ind.label} className="card-hover rounded-xl border p-5"
                style={{ background: colors.ink.raised, borderColor: colors.ink.border }}>
                <h3 className="font-heading font-bold text-sm text-amber-brand mb-2">{ind.label}</h3>
                <p className="font-body text-xs text-text-secondary leading-relaxed">{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-ink-border" style={{ background: colors.amber.faint }}>
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12 text-center">
          <h2 className="font-display font-black text-text-primary mb-4"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
            Ready to join them?
          </h2>
          <p className="font-body text-text-secondary mb-8 max-w-md mx-auto">
            Start with any plan or get in touch for a custom brief.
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
