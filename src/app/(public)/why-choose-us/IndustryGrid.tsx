'use client';

import { motion } from 'framer-motion';
import { animation, colors } from '@/lib/theme';

const INDUSTRIES = [
  { label: 'Startups & Founders',          desc: 'Growth content, thought leadership, and brand narrative for early-stage companies building authority fast.' },
  { label: 'Corporates',                   desc: 'Board-ready reports, internal communications, and enterprise-grade content for established organisations.' },
  { label: 'Marketing & Digital Agencies', desc: 'White-label content at scale — delivered seamlessly under your brand, invisible partnership.' },
  { label: 'SaaS & Technology',            desc: 'Technical yet accessible content for platforms, tools, and software brands targeting B2B buyers.' },
  { label: 'Sports & Media',               desc: 'Match reports, analysis, editorial, and fan-facing content delivered fast — often within 24 hours.' },
  { label: 'Education & Study Abroad',     desc: 'Student guides, university profiles, programme overviews, and consultant-facing content for the education sector.' },
  { label: 'Healthcare & Wellness',        desc: 'Accurate, accessible health content — from patient education to clinical summaries and wellness brand blogs.' },
  { label: 'Industrial & Safety',          desc: 'Technical writing for manufacturing, engineering, and safety compliance — jargon that works, prose that reads.' },
  { label: 'E-commerce',                   desc: 'Product copy, buying guides, and category content that ranks on Google and converts on the page.' },
];

export default function IndustryGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {INDUSTRIES.map((ind, i) => (
        <motion.div
          key={ind.label}
          variants={animation.fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          transition={{ delay: (i % 3) * 0.08 }}
          className="rounded-xl border p-6"
          style={{ background: colors.ink.base, borderColor: colors.ink.border }}
        >
          <h3 className="font-heading font-bold text-sm text-amber-brand uppercase tracking-widest mb-2">
            {ind.label}
          </h3>
          <p className="font-body text-sm text-text-secondary leading-relaxed">{ind.desc}</p>
        </motion.div>
      ))}
    </div>
  );
}
