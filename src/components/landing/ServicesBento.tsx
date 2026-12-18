'use client';

import { motion } from 'framer-motion';
import SectionWrapper from '@/components/shared/SectionWrapper';
import StatCounter from '@/components/shared/StatCounter';
import { animation, colors } from '@/lib/theme';

const BENTO = [
  {
    span: 'col-span-2',
    bg: colors.ink.base,
    num: '01',
    icon: '✍️',
    title: 'Blog Writing',
    body: 'Long-form SEO articles that rank, educate, and convert.',
    tags: ['SEO', 'Long-form', 'Research'],
  },
  {
    span: 'col-span-2',
    bg: colors.ink.raised,
    num: '02',
    icon: '🖊️',
    title: 'Web Copywriting',
    body: 'High-conversion copy for homepages, landing pages, and product pages.',
    tags: ['Conversion', 'Brand voice'],
  },
  {
    span: 'col-span-2',
    bg: colors.ink.base,
    num: '03',
    icon: '🔄',
    title: 'Content as a Service',
    body: 'Unlimited content requests on a monthly retainer — your entire content pipeline, handled.',
    tags: ['Retainer', 'Scalable'],
  },
  {
    span: 'col-span-3',
    bg: colors.ink.deep,
    isStat: true,
    statEnd: 2000000,
    statSuffix: 'M+',
    statDivisor: 1000000,
    statLabel: 'Words delivered',
  },
  {
    span: 'col-span-3',
    bg: colors.amber.deep,
    isAmber: true,
    num: '04',
    icon: '📄',
    title: 'White Papers & Reports',
    body: 'Authoritative B2B content that builds thought leadership and drives pipeline.',
    tags: ['B2B', 'Authority'],
  },
  {
    span: 'col-span-2',
    bg: colors.ink.raised,
    num: '05',
    icon: '🛍️',
    title: 'Product Descriptions',
    body: 'Benefit-led copy for e-commerce and SaaS that sells.',
    tags: ['E-commerce', 'SaaS'],
  },
  {
    span: 'col-span-2',
    bg: colors.ink.base,
    num: '06',
    icon: '📧',
    title: 'Email & LinkedIn',
    body: 'Nurture sequences and LinkedIn content that builds relationships at scale.',
    tags: ['Sequences', 'Nurture'],
  },
  {
    span: 'col-span-2',
    bg: colors.ink.raised,
    isStat2: true,
    statEnd: 150,
    statSuffix: '+',
    statLabel: 'Happy clients',
  },
];

export default function ServicesBento() {
  return (
    <SectionWrapper id="services" className="py-28" style={{ background: colors.ink.base }}>
      <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
        <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
          What We Write
        </p>
        <h2
          className="font-display font-black text-text-primary leading-tight mb-12"
          style={{ fontSize: 'clamp(34px, 4vw, 54px)' }}
        >
          Every format.<br />
          <span className="italic text-amber-brand">One partner.</span>
        </h2>

        {/* Responsive grid — on mobile single col, lg: 6-col */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {BENTO.map((card, i) => {
            if (card.isStat) {
              return (
                <motion.div
                  key={i}
                  variants={animation.fadeUp}
                  transition={{ delay: i * 0.06 }}
                  className={`${card.span} rounded-xl p-7 flex flex-col items-center justify-center min-h-[180px]`}
                  style={{ background: card.bg }}
                >
                  <p className="font-heading font-extrabold text-amber-brand leading-none mb-2"
                    style={{ fontSize: 'clamp(52px, 6vw, 72px)' }}
                  >
                    2M+
                  </p>
                  <p className="font-body text-sm text-text-secondary">{card.statLabel}</p>
                </motion.div>
              );
            }
            if (card.isStat2) {
              return (
                <motion.div
                  key={i}
                  variants={animation.fadeUp}
                  transition={{ delay: i * 0.06 }}
                  className={`${card.span} rounded-xl p-7 flex flex-col items-center justify-center min-h-[180px]`}
                  style={{ background: card.bg }}
                >
                  <StatCounter
                    end={150}
                    suffix="+"
                    label={card.statLabel ?? ''}
                    numberClassName="text-5xl"
                  />
                </motion.div>
              );
            }

            const isAmber = !!card.isAmber;
            const textColor = isAmber ? colors.onBrand.text : colors.text.primary;
            const bodyColor = isAmber ? colors.onBrand.soft : colors.text.secondary;
            const tagBg = isAmber ? colors.onBrand.tint : colors.amber.faint;
            const tagColor = isAmber ? colors.onBrand.text : colors.text.muted;

            return (
              <motion.div
                key={i}
                variants={animation.fadeUp}
                transition={{ delay: i * 0.06 }}
                className={`${card.span} rounded-xl p-7 min-h-[200px] flex flex-col group hover:-translate-y-1 transition-transform duration-300 cursor-default`}
                style={{
                  background: card.bg,
                  border: `1px solid ${isAmber ? 'transparent' : colors.ink.border}`,
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="font-heading text-xs font-bold uppercase tracking-widest"
                    style={{ color: isAmber ? colors.onBrand.muted : colors.text.muted }}>
                    {card.num}
                  </span>
                  <span className="text-2xl">{card.icon}</span>
                </div>
                <h3 className="font-display font-bold text-xl mb-2" style={{ color: textColor }}>
                  {card.title}
                </h3>
                <p className="font-body text-sm leading-relaxed flex-1" style={{ color: bodyColor }}>
                  {card.body}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {card.tags?.map((t) => (
                    <span
                      key={t}
                      className="font-heading text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded"
                      style={{ background: tagBg, color: tagColor }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
