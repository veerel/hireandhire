'use client';

import { motion } from 'framer-motion';
import { animation, colors } from '@/lib/theme';

const DIFFERENTIATORS = [
  {
    title: 'Content-only focus',
    body: "We don't do ads, social, or SEO audits. Just content — and that specialisation means every piece is better than what a generalist agency produces.",
  },
  {
    title: 'SEO-first writing',
    body: "Every article is built on keyword research, SERP intent analysis, and semantic structure. Rankings aren't a bonus — they're the baseline.",
  },
  {
    title: 'Zero briefing overhead',
    body: 'Our 3-minute intake form replaces hour-long calls. Structured briefs mean faster turnaround and fewer revision rounds.',
  },
  {
    title: 'Dedicated writers',
    body: 'You get one writer per account — not a rotating pool. Your writer learns your brand voice and gets sharper every month.',
  },
  {
    title: 'White-label available',
    body: "Agencies resell our content under their brand. No watermarks, no credit required. We stay invisible, you look great.",
  },
  {
    title: '3 decades of collective experience',
    body: 'Our team brings 30+ years of combined writing expertise across content, journalism, copywriting, and SEO — so every brief lands with a writer who has done it before.',
  },
];

export default function DifferentiatorCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {DIFFERENTIATORS.map((d, i) => (
        <motion.div
          key={d.title}
          variants={animation.fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ delay: (i % 3) * 0.1 }}
          className="rounded-xl border p-6 hover:-translate-y-1 transition-transform duration-300"
          style={{ background: colors.ink.raised, borderColor: colors.ink.border }}
        >
          <div className="w-7 h-7 rounded-full flex items-center justify-center mb-4"
            style={{ background: colors.amber.faint, border: `1px solid ${colors.border.amber}` }}>
            <span className="font-heading text-xs font-black text-amber-brand">
              {String(i + 1).padStart(2, '0')}
            </span>
          </div>
          <h3 className="font-display font-bold text-lg text-text-primary mb-2">{d.title}</h3>
          <p className="font-body text-sm text-text-secondary leading-relaxed">{d.body}</p>
        </motion.div>
      ))}
    </div>
  );
}
