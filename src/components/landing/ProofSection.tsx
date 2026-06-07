'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import SectionWrapper, { FadeChild } from '@/components/shared/SectionWrapper';
import { animation, colors } from '@/lib/theme';

const SERP_CARDS = [
  { rank: '#1', title: 'Best Content Writing Agency in India 2024', url: 'hireandhire.in › services › content-writing', bar: 98 },
  { rank: '#2', title: 'What is Content as a Service (CaaS)?', url: 'hireandhire.in › blog › caas-guide', bar: 91 },
  { rank: '#1', title: 'SEO Blog Writing Services for SaaS Companies', url: 'hireandhire.in › services › seo-blogs', bar: 96 },
  { rank: '#3', title: 'White Paper Writing Services — B2B Authority', url: 'hireandhire.in › services › white-papers', bar: 85 },
];

const TESTIMONIALS = [
  {
    initials: 'RS',
    name: 'Rahul S.',
    role: 'Marketing Head, SaaS Co.',
    quote: 'HIRE n HIRE transformed our content strategy. Rankings improved by 280% in just 4 months — every piece is researched, well-written, and delivers results.',
    rating: 5,
  },
  {
    initials: 'PA',
    name: 'Priya A.',
    role: 'Founder, Digital Agency',
    quote: 'We white-label HIRE n HIRE for 12 of our clients. Quality is consistently high, turnarounds are fast, and they never miss a deadline. Perfect agency partner.',
    rating: 5,
  },
  {
    initials: 'KM',
    name: 'Kiran M.',
    role: 'E-commerce Brand Owner',
    quote: 'Product descriptions that actually sell. Our conversion rate improved after switching to HIRE n HIRE copy. Worth every rupee.',
    rating: 5,
  },
];

export default function ProofSection() {
  return (
    <SectionWrapper
      id="proof"
      className="py-28"
      style={{ background: colors.ink.deep }}
    >
      <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
        <FadeChild>
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Proof & Results
          </p>
          <h2
            className="font-display font-black text-text-primary leading-tight mb-4"
            style={{ fontSize: 'clamp(34px, 4vw, 54px)' }}
          >
            Content that actually ranks.
          </h2>
          <p className="font-body text-lg text-text-secondary mb-12 max-w-xl">
            Hover any card to see the result. Company names stay blurred.
          </p>
        </FadeChild>

        {/* SERP cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16">
          {SERP_CARDS.map((card, i) => (
            <motion.div
              key={i}
              variants={animation.fadeUp}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl p-6 group border cursor-default"
              style={{ background: colors.ink.raised, borderColor: colors.ink.border }}
            >
              <div className="flex items-start gap-4 mb-4">
                <span
                  className="font-heading font-black text-sm px-2 py-1 rounded flex-shrink-0"
                  style={{ background: colors.emerald.brand, color: '#fff' }}
                >
                  {card.rank}
                </span>
                <div className="min-w-0">
                  <p
                    className="font-heading font-semibold text-sm text-text-primary transition-all duration-300 group-hover:blur-0"
                    style={{ filter: 'blur(5px)' }}
                    onMouseEnter={(e) => { (e.target as HTMLElement).style.filter = 'blur(0)'; }}
                    onMouseLeave={(e) => { (e.target as HTMLElement).style.filter = 'blur(5px)'; }}
                  >
                    {card.title}
                  </p>
                  <p className="font-body text-xs text-emerald-brand mt-1 truncate">{card.url}</p>
                </div>
              </div>
              {/* Progress bar */}
              <div className="h-1 rounded-full" style={{ background: colors.ink.border }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: colors.emerald.brand }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${card.bar}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.3 + i * 0.1 }}
                />
              </div>
              <p className="font-body text-xs text-text-muted mt-2">Ranking position performance: {card.bar}%</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              variants={animation.fadeUp}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="rounded-xl p-7 border"
              style={{ background: colors.ink.raised, borderColor: colors.ink.border }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="fill-amber-brand text-amber-brand" />
                ))}
              </div>
              {/* Quote */}
              <blockquote
                className="font-body text-sm text-text-secondary leading-relaxed italic mb-6 pl-3"
                style={{ borderLeft: `2px solid ${colors.amber.brand}` }}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center font-heading font-bold text-xs text-ink-void flex-shrink-0"
                  style={{ background: colors.amber.brand }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-heading font-semibold text-sm text-text-primary">{t.name}</p>
                  <p className="font-body text-xs text-text-muted">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
