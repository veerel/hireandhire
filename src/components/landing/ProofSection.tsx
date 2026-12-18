'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import SectionWrapper, { FadeChild } from '@/components/shared/SectionWrapper';
import { animation, colors } from '@/lib/theme';
import type { DbTestimonial } from '@/types';

const SERP_CARDS = [
  { rank: '#1', title: 'Best Web Design Company in Chennai',  url: 'client-domain.in › web-design-chennai',   bar: 98 },
  { rank: '#2', title: 'Best SEO Company in Chennai',         url: 'client-domain.in › seo-company-chennai',  bar: 91 },
  { rank: '#1', title: 'Technical SEO Services',              url: 'client-domain.in › technical-seo',        bar: 96 },
  { rank: '#3', title: 'SEO for Manufacturers',               url: 'client-domain.in › seo-manufacturers',    bar: 85 },
];

export default function ProofSection({ testimonials }: { testimonials: DbTestimonial[] }) {
  return (
    <SectionWrapper id="proof" className="py-28" style={{ background: colors.ink.deep }}>
      <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
        <FadeChild>
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Proof & Results
          </p>
          <h2 className="font-display font-black text-text-primary leading-tight mb-4"
            style={{ fontSize: 'clamp(34px, 4vw, 54px)' }}>
            Content that actually ranks.
          </h2>
          <p className="font-body text-lg text-text-secondary mb-12 max-w-xl">
            Hover any card to see the result. Company names stay blurred.
          </p>
        </FadeChild>

        {/* SERP cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16">
          {SERP_CARDS.map((card, i) => (
            <motion.div key={i} variants={animation.fadeUp} transition={{ delay: i * 0.1 }}
              className="card-hover rounded-xl p-6 group border cursor-default"
              style={{ background: colors.ink.raised, borderColor: colors.ink.border }}>
              <div className="flex items-start gap-4 mb-4">
                <span className="font-heading font-black text-sm px-2 py-1 rounded flex-shrink-0"
                  style={{ background: colors.emerald.brand, color: colors.onBrand.text }}>
                  {card.rank}
                </span>
                <div className="min-w-0">
                  <p className="font-heading font-semibold text-sm text-text-primary transition-all duration-300"
                    style={{ filter: 'blur(5px)' }}
                    onMouseEnter={(e) => { (e.target as HTMLElement).style.filter = 'blur(0)'; }}
                    onMouseLeave={(e) => { (e.target as HTMLElement).style.filter = 'blur(5px)'; }}>
                    {card.title}
                  </p>
                  <p className="font-body text-xs text-emerald-brand mt-1 truncate">{card.url}</p>
                </div>
              </div>
              <div className="h-1 rounded-full" style={{ background: colors.ink.border }}>
                <motion.div className="h-full rounded-full" style={{ background: colors.emerald.brand }}
                  initial={{ width: 0 }} whileInView={{ width: `${card.bar}%` }}
                  viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.3 + i * 0.1 }} />
              </div>
              <p className="font-body text-xs text-text-muted mt-2">Ranking position performance: {card.bar}%</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonials carousel */}
        {testimonials.length > 0 && (
          <>
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-6">
              What clients say
            </p>
            <div className="overflow-hidden -mx-5 lg:-mx-12 px-5 lg:px-12">
              <div
                className="flex gap-5"
                style={{ animation: 'testimonial-scroll 28s linear infinite', width: 'max-content' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.animationPlayState = 'paused'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.animationPlayState = 'running'; }}
              >
                {[...testimonials, ...testimonials].map((t, i) => (
                  <div key={i} className="card-hover rounded-xl p-7 border flex-shrink-0 flex flex-col"
                    style={{ background: colors.ink.raised, borderColor: colors.ink.border, width: '340px' }}>
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} size={14} className="fill-amber-brand text-amber-brand" />
                      ))}
                    </div>
                    <blockquote className="font-body text-sm text-text-secondary leading-relaxed italic mb-6 pl-3 flex-1"
                      style={{ borderLeft: `2px solid ${colors.amber.brand}` }}>
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center font-heading font-bold text-xs text-ink-void flex-shrink-0"
                        style={{ background: colors.amber.brand }}>
                        {t.avatar_initials || t.author_name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-heading font-semibold text-sm text-text-primary">{t.author_name}</p>
                        <p className="font-body text-xs text-text-muted">
                          {t.author_role}{t.author_company ? ` · ${t.author_company}` : ''}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <style>{`
              @keyframes testimonial-scroll {
                0%   { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
            `}</style>
          </>
        )}
      </div>
    </SectionWrapper>
  );
}
