'use client';

import { motion } from 'framer-motion';
import { animation, colors } from '@/lib/theme';

const WHO_WE_WRITE_FOR = [
  { label: 'Corporates',                   desc: 'Board-ready reports, internal communications, and enterprise-grade SEO content for established organisations.' },
  { label: 'Marketing & Digital Agencies', desc: 'White-label content at scale — delivered seamlessly under your brand, invisible partnership, no attribution required.' },
  { label: 'Web Builders & SaaS',          desc: 'Product pages, onboarding docs, blog content, and case studies for digital products and software platforms.' },
  { label: 'Startups & Founders',          desc: 'Growth content, thought leadership, and brand narrative for early-stage companies building authority fast.' },
  { label: 'E-commerce',                   desc: 'Product copy, buying guides, and category content that ranks on Google and converts on the page.' },
  { label: 'SaaS & Technology',            desc: 'Technical yet accessible content for platforms, tools, and software brands targeting B2B buyers.' },
  { label: 'Sports & Media',               desc: 'Match reports, analysis, editorial, and fan-facing content delivered fast — often within 24 hours.' },
  { label: 'Education & Study Abroad',     desc: 'Student guides, university profiles, programme overviews, and consultant-facing content for the education sector.' },
  { label: 'Healthcare & Wellness',        desc: 'Accurate, accessible health content — from patient education to clinical summaries and wellness brand blogs.' },
  { label: 'Finance & Legal',              desc: 'Credibility-first content for regulated industries — market outlooks, compliance explainers, and investment narratives.' },
  { label: 'Industrial & Safety',          desc: 'Technical writing for manufacturing, engineering, and safety compliance — jargon that works, prose that reads.' },
  { label: 'Recruitment & Staffing',       desc: 'Employer brand content, candidate-facing blogs, and LinkedIn thought leadership that attracts talent and builds pipeline.' },
];

export default function IndustryGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {WHO_WE_WRITE_FOR.map((item, i) => (
        <motion.div
          key={item.label}
          variants={animation.fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          transition={{ delay: (i % 4) * 0.07 }}
          className="card-hover rounded-xl border p-5"
          style={{ background: colors.ink.base, borderColor: colors.ink.border }}
        >
          <h3 className="font-heading font-bold text-xs text-amber-brand uppercase tracking-widest mb-2">
            {item.label}
          </h3>
          <p className="font-body text-xs text-text-secondary leading-relaxed">{item.desc}</p>
        </motion.div>
      ))}
    </div>
  );
}
