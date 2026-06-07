'use client';

import { motion } from 'framer-motion';
import SectionWrapper, { FadeChild } from '@/components/shared/SectionWrapper';
import StatCounter from '@/components/shared/StatCounter';
import AnnotatedWord from '@/components/shared/AnnotatedWord';
import { animation, colors } from '@/lib/theme';

const STEPS = [
  {
    num: '01',
    title: 'Brief & Research',
    body: 'You share your goals. We research your niche, competitors, and search intent to build a content brief that is laser-focused on ranking.',
  },
  {
    num: '02',
    title: 'Strategy & Outline',
    body: 'We build a detailed outline — headings, angle, word count, and internal link opportunities — before a word of copy is written.',
  },
  {
    num: '03',
    title: 'Write & Optimise',
    body: 'Expert writers produce content against the brief, optimising for the focus keyword while maintaining natural, engaging prose.',
  },
  {
    num: '04',
    title: 'Rank',
    body: 'Publish, measure, iterate. We track rankings and refine over time so your content gets better — not just published and forgotten.',
  },
];

export default function AuthoritySection() {
  return (
    <SectionWrapper
      id="results"
      className="py-28"
      style={{ background: colors.navy.brand }}
    >
      <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
        {/* Stats row */}
        <FadeChild>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 pb-20 border-b border-white/10">
            <StatCounter end={2000000} suffix="+" label="Words delivered" numberClassName="text-4xl" />
            <StatCounter end={150} suffix="+" label="Happy clients" numberClassName="text-4xl" />
            <StatCounter end={312} suffix="%" label="Avg ranking improvement" numberClassName="text-4xl" />
            <StatCounter end={98} suffix="%" label="Client retention" numberClassName="text-4xl" />
          </div>
        </FadeChild>

        {/* Process */}
        <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-5">
          Our Process
        </p>
        <h2
          className="font-display font-black text-text-primary leading-tight mb-12"
          style={{ fontSize: 'clamp(34px, 4vw, 54px)' }}
        >
          How we make content{' '}
          <AnnotatedWord
            width={100}
            pathD="M2,10 Q26,4 50,9 Q76,14 98,8"
            className="italic text-amber-brand"
          >
            Rank.
          </AnnotatedWord>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              variants={animation.fadeUp}
              transition={{ delay: 0.1 + i * 0.1 }}
              className="rounded-xl p-7"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <p
                className="font-heading font-black mb-4"
                style={{ fontSize: 'clamp(36px, 4vw, 52px)', color: colors.amber.brand }}
              >
                {step.num}
              </p>
              <h3 className="font-display font-bold text-lg text-text-primary mb-3">
                {step.title}
              </h3>
              <p className="font-body text-sm text-text-secondary leading-relaxed">{step.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
