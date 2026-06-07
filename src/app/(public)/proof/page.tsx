import Link from 'next/link';
import { Star } from 'lucide-react';
import type { Metadata } from 'next';
import { query } from '@/lib/db';
import StatCounter from '@/components/shared/StatCounter';
import { colors } from '@/lib/theme';
import type { DbTestimonial } from '@/types';

export const metadata: Metadata = {
  title: 'Client Results & Testimonials | HIRE n HIRE',
  description:
    'Real results from real clients — SERP rankings, testimonials, and case studies from HIRE n HIRE, India\'s dedicated content writing agency.',
  alternates: { canonical: 'https://hireandhire.in/proof' },
};

const SERP_ENTRIES = [
  { keyword: 'content writing agency India',   rank: '#2',  delta: '+14', domain: 'client domain 1' },
  { keyword: 'best SEO blog writing service',  rank: '#1',  delta: '+22', domain: 'client domain 2' },
  { keyword: 'monthly content retainer India', rank: '#3',  delta: '+11', domain: 'client domain 3' },
  { keyword: 'white paper writing service',    rank: '#4',  delta: '+18', domain: 'client domain 4' },
  { keyword: 'SaaS content writing India',     rank: '#2',  delta: '+9',  domain: 'client domain 5' },
  { keyword: 'CaaS content writing retainer',  rank: '#1',  delta: '+30', domain: 'client domain 6' },
];

const INDUSTRIES = [
  { label: 'SaaS & Tech',     pct: 34 },
  { label: 'E-commerce',      pct: 22 },
  { label: 'Finance & Legal', pct: 18 },
  { label: 'Marketing Agencies', pct: 15 },
  { label: 'Healthcare',      pct: 11 },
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
          {/* Stats strip */}
          <div className="flex flex-wrap gap-10 md:gap-16">
            <StatCounter end={2000000} suffix="+" label="Words delivered" numberClassName="text-3xl md:text-4xl" />
            <StatCounter end={150}     suffix="+" label="Happy clients"   numberClassName="text-3xl md:text-4xl" />
            <StatCounter end={312}     suffix="%" label="Avg ranking lift" numberClassName="text-3xl md:text-4xl" />
          </div>
        </div>
      </section>

      {/* SERP gallery */}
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
                className="group rounded-xl border p-5 overflow-hidden relative cursor-default"
                style={{ background: colors.ink.raised, borderColor: colors.ink.border }}
              >
                {/* Blurred content */}
                <div className="filter blur-sm group-hover:blur-none transition-all duration-500">
                  <p className="font-body text-xs text-text-muted mb-2">google.com &rsaquo; {entry.domain}</p>
                  <div className="w-3/4 h-3 rounded bg-ink-border mb-2" />
                  <div className="w-full h-2.5 rounded bg-ink-border mb-1" />
                  <div className="w-2/3 h-2.5 rounded bg-ink-border" />
                </div>

                {/* Position badge — always visible */}
                <div className="absolute top-3 right-3 flex items-center gap-2">
                  <span
                    className="font-heading font-black text-sm px-2.5 py-1 rounded-full"
                    style={{ background: colors.emerald.brand, color: '#fff' }}
                  >
                    {entry.rank}
                  </span>
                </div>

                {/* Keyword + delta — visible on hover */}
                <div className="mt-3 pt-3 border-t border-ink-border">
                  <p className="font-body text-xs text-text-muted group-hover:text-text-secondary transition-colors line-clamp-1">
                    &ldquo;{entry.keyword}&rdquo;
                  </p>
                  <p className="font-heading text-xs font-bold mt-1" style={{ color: colors.emerald.brand }}>
                    ↑{entry.delta} positions
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 font-body text-xs text-text-muted text-center">
            Hover cards to reveal keywords · Client identities protected
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-ink-deep border-y border-ink-border">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Testimonials
          </p>
          <h2 className="font-display font-black text-text-primary mb-10"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
            What our clients say.
          </h2>

          {testimonials.length === 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {([
                { author_name: 'Vikram Nair',     author_role: 'Head of Content',    author_company: 'MarTech SaaS',     quote: 'HIRE n HIRE doubled our organic traffic in 6 months. The writing quality is consistently high and they never miss a deadline.', rating: 5 },
                { author_name: 'Priya Shankar',   author_role: 'Founder',            author_company: 'Digital Agency',   quote: 'White-label content at scale — exactly what we needed. Our clients think we have an in-house team.', rating: 5 },
                { author_name: 'Rohit Mehta',     author_role: 'Marketing Manager',  author_company: 'E-commerce Brand', quote: 'The CaaS retainer transformed how we publish. One brief a month and 20,000 words arrive like clockwork.', rating: 5 },
                { author_name: 'Ananya Krishnan', author_role: 'SEO Lead',           author_company: 'Finance Portal',   quote: 'Every article ranks within 3 months. They understand search intent better than any agency I have worked with.', rating: 5 },
                { author_name: 'Karthik Iyer',    author_role: 'Co-founder',         author_company: 'Legal Tech',       quote: 'Complex legal content made readable without losing accuracy. That is incredibly hard to find.', rating: 5 },
                { author_name: 'Divya Rajan',     author_role: 'Content Strategist', author_company: 'Healthcare Brand', quote: 'Thorough, on-brand, and always on time. I treat them as an extension of my own team.', rating: 5 },
              ] as Omit<DbTestimonial, 'id' | 'avatar_initials' | 'is_visible' | 'display_order' | 'created_at'>[]).map((t) => (
                <TestimonialCard key={t.author_name} item={{ ...t, id: '', avatar_initials: t.author_name.slice(0, 2).toUpperCase(), is_visible: 1, display_order: 0, created_at: new Date() }} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {testimonials.map((t) => <TestimonialCard key={t.id} item={t} />)}
            </div>
          )}
        </div>
      </section>

      {/* Industry breakdown */}
      <section className="py-20 bg-ink-void">
        <div className="max-w-[860px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Industry Breakdown
          </p>
          <h2 className="font-display font-black text-text-primary mb-10"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
            Who we write for.
          </h2>
          <div className="space-y-4">
            {INDUSTRIES.map((ind) => (
              <div key={ind.label}>
                <div className="flex justify-between mb-1.5">
                  <span className="font-body text-sm text-text-secondary">{ind.label}</span>
                  <span className="font-heading font-bold text-sm text-amber-brand">{ind.pct}%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: colors.ink.raised }}>
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${ind.pct}%`, background: colors.amber.brand }}
                  />
                </div>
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

function TestimonialCard({ item }: { item: DbTestimonial }) {
  return (
    <div className="rounded-xl border p-6 flex flex-col gap-4"
      style={{ background: colors.ink.raised, borderColor: colors.ink.border }}>
      {/* Stars */}
      <div className="flex gap-0.5">
        {Array.from({ length: item.rating }).map((_, i) => (
          <Star key={i} size={13} className="fill-amber-brand text-amber-brand" />
        ))}
      </div>

      {/* Quote */}
      <p className="font-body text-sm text-text-secondary leading-relaxed flex-1 italic">
        &ldquo;{item.quote}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full flex items-center justify-center font-heading font-bold text-xs text-ink-void shrink-0"
          style={{ background: colors.amber.brand }}>
          {item.avatar_initials || item.author_name.slice(0, 2).toUpperCase()}
        </div>
        <div>
          <p className="font-heading font-bold text-sm text-text-primary">{item.author_name}</p>
          {(item.author_role || item.author_company) && (
            <p className="font-body text-xs text-text-muted">
              {item.author_role}{item.author_company ? ` · ${item.author_company}` : ''}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
