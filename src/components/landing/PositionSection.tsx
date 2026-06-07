'use client';

import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import SectionWrapper, { FadeChild } from '@/components/shared/SectionWrapper';
import AnnotatedWord from '@/components/shared/AnnotatedWord';
import { animation, colors } from '@/lib/theme';

const DIFFERENTIATORS = [
  {
    number: '01',
    title: 'Content-only focus',
    body: 'We do one thing and do it well. No ads, no social media management — just exceptional written content that moves search rankings and converts readers.',
  },
  {
    number: '02',
    title: 'SEO baked in',
    body: 'Every piece is researched, structured, and optimised for the terms your audience actually searches. Rankings are a side effect of doing content right.',
  },
  {
    number: '03',
    title: 'Dedicated writer',
    body: 'You get a consistent voice, not a rotating pool of freelancers. Your writer learns your brand and gets better at sounding like you over time.',
  },
  {
    number: '04',
    title: 'No lock-in contracts',
    body: 'Month-to-month, pause anytime. We earn your business every month by delivering content that actually performs — not by trapping you in a contract.',
  },
];

export default function PositionSection() {
  return (
    <SectionWrapper
      className="py-28 bg-ink-deep"
      stagger
    >
      <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
        {/* Eyebrow */}
        <FadeChild delay={0}>
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-5">
            Why HIRE n HIRE
          </p>
        </FadeChild>

        {/* Heading */}
        <FadeChild delay={0.1}>
          <h2
            className="font-display font-black text-text-primary leading-tight mb-6"
            style={{ fontSize: 'clamp(34px, 4vw, 54px)' }}
          >
            Not an agency.<br />
            A{' '}
            <AnnotatedWord
              width={110}
              pathD="M2,10 Q28,4 55,9 Q82,14 108,8"
              className="italic text-amber-brand"
            >
              better.
            </AnnotatedWord>
            {' '}partner.
          </h2>
        </FadeChild>

        {/* Body */}
        <FadeChild delay={0.2}>
          <p className="font-body text-lg text-text-secondary leading-relaxed max-w-2xl mb-16">
            Most &ldquo;content agencies&rdquo; are digital marketing firms that write blog posts on the side.
            We&rsquo;re not. Content writing is all we do — which means we&rsquo;re just better at it.
          </p>
        </FadeChild>

        {/* Differentiator grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {DIFFERENTIATORS.map((d, i) => (
            <motion.div
              key={d.number}
              variants={animation.fadeUp}
              transition={{ delay: 0.1 + i * 0.1 }}
              className="rounded-xl p-7 border group hover:-translate-y-1 transition-transform duration-300"
              style={{
                background: colors.ink.base,
                borderColor: colors.ink.border,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = colors.border.amber;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = colors.ink.border;
              }}
            >
              <p className="font-heading text-xs font-bold text-text-muted uppercase tracking-widest mb-3">
                {d.number}
              </p>
              <h3 className="font-display font-bold text-xl text-text-primary mb-3 flex items-center gap-2">
                {d.title}
                <ChevronRight
                  size={16}
                  className="text-amber-brand opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </h3>
              <p className="font-body text-sm text-text-secondary leading-relaxed">{d.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
