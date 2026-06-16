'use client';

import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { colors } from '@/lib/theme';

const FORMATS = [
  { name: 'Blog Article',            sla: '5 days',   words: '1,000–3,000 words',          desc: 'SEO-first, long-form articles built on keyword research and SERP intent analysis.' },
  { name: 'Web Copy',                sla: '5 days',   words: 'Per page',                   desc: 'Homepage, service, landing page, and about page copy that converts and ranks.' },
  { name: 'White Paper',             sla: '14 days',  words: '2,000–5,000 words',          desc: 'Research-backed documents that establish authority and generate B2B leads.' },
  { name: 'Product Description',     sla: '3 days',   words: '150–300 words',              desc: 'Feature-to-benefit copy in bulk — CSV or Sheets delivery, keyword-optimised.' },
  { name: 'Email Sequence',          sla: '5 days',   words: '150–250 words per email',    desc: 'Cold outreach, nurture, and onboarding sequences that sound human and get replies.' },
  { name: 'LinkedIn Content',        sla: '3 days',   words: '150–500 words per post',     desc: 'Thought-leadership posts, personal brand essays, and founder narratives.' },
  { name: 'Content Rejuvenation',    sla: '3 days',   words: 'Varies by piece',            desc: 'Refresh outdated articles with updated data, improved structure, and re-optimised keywords.' },
  { name: 'SEO Incorporation',       sla: '2 days',   words: 'Any length',                 desc: 'Add keyword optimisation, meta copy, and on-page SEO to your existing content.' },
  { name: 'Cold Emails',             sla: '4 days',   words: 'Min. 100 emails',            desc: 'High-volume personalised cold email copy — subject lines, bodies, and follow-ups at scale.' },
  { name: 'Content Calendar',        sla: '2 days',   words: 'Monthly plan',               desc: 'A full editorial calendar with topic ideas, keywords, and publish dates for your team.' },
  { name: 'Sports Analysis',         sla: '24 hours', words: '500–1,200 words',            desc: 'Match reports, post-game analysis, and sports editorial — delivered within 24 hours of the final whistle.' },
  { name: 'Corporate Brochure',      sla: '7 days',   words: '800–2,000 words',            desc: 'Company overview, service brochures, and annual report copy — professional and on-brand.' },
  { name: 'Social Media Copy',       sla: '3 days',   words: '50–150 words per post',      desc: 'Platform-native copy for Instagram, Twitter/X, Facebook, and LinkedIn — batch delivered.' },
];

export default function DeliverySlideshow() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function scrollTo(index: number) {
    setActive(index);
    const el = trackRef.current;
    if (!el) return;
    const card = el.children[index] as HTMLElement;
    if (card) {
      el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: 'smooth' });
    }
  }

  return (
    <section className="py-20 bg-ink-deep border-y border-ink-border">
      <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
        <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
          Delivery Formats
        </p>
        <div className="flex items-end justify-between mb-8 gap-4">
          <h2 className="font-display font-black text-text-primary"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
            Every format we deliver.
          </h2>
          <div className="hidden md:flex items-center gap-3 mb-1 shrink-0">
            <button
              onClick={() => scrollTo(Math.max(active - 1, 0))}
              disabled={active === 0}
              className="flex items-center gap-1 font-heading text-xs font-bold transition-colors disabled:opacity-30"
              style={{ color: active === 0 ? 'inherit' : 'var(--color-amber-brand)' }}
            >
              <ChevronLeft size={14} /> Prev
            </button>
            <span className="font-body text-xs text-text-muted">{active + 1} / {FORMATS.length}</span>
            <button
              onClick={() => scrollTo(Math.min(active + 1, FORMATS.length - 1))}
              disabled={active === FORMATS.length - 1}
              className="flex items-center gap-1 font-heading text-xs font-bold transition-colors disabled:opacity-30"
              style={{ color: active === FORMATS.length - 1 ? 'inherit' : 'var(--color-amber-brand)' }}
            >
              Next <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* Scrollable track */}
        <div
          ref={trackRef}
          className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {FORMATS.map((fmt, i) => (
            <div
              key={fmt.name}
              onClick={() => setActive(i)}
              className="snap-start flex-shrink-0 rounded-xl border p-6 cursor-pointer transition-all duration-200"
              style={{
                width: '280px',
                background: active === i ? colors.ink.raised : colors.ink.base,
                borderColor: active === i ? colors.amber.brand : colors.ink.border,
                boxShadow: active === i ? `0 0 30px rgba(232,148,26,0.08)` : 'none',
              }}
            >
              <p
                className="font-heading font-black text-xs uppercase tracking-widest mb-3"
                style={{ color: active === i ? colors.amber.brand : colors.text.muted }}
              >
                {fmt.sla}
              </p>
              <h3 className="font-display font-bold text-lg text-text-primary mb-1">{fmt.name}</h3>
              <p className="font-body text-xs text-amber-brand mb-3">{fmt.words}</p>
              <p className="font-body text-sm text-text-secondary leading-relaxed">{fmt.desc}</p>
            </div>
          ))}
        </div>

        {/* Dot indicators */}
        <div className="flex gap-1.5 mt-4 justify-center">
          {FORMATS.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              className="rounded-full transition-all duration-200"
              style={{
                width: active === i ? '20px' : '6px',
                height: '6px',
                background: active === i ? colors.amber.brand : colors.ink.border,
              }}
              aria-label={`Go to format ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
