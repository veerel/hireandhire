'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import AnnotatedWord from '@/components/shared/AnnotatedWord';
import StatCounter from '@/components/shared/StatCounter';
import LiveTicker from '@/components/shared/LiveTicker';
import { animation, colors } from '@/lib/theme';

const TYPEWRITER_WORDS = [
  'SEO content.',
  'website landing pages.',
  'blog posts.',
  'comparison articles.',
  'ultimate guides.',
  'case studies.',
  'sports articles.',
  'industry reports.',
  'statistics pages.',
];

function Typewriter() {
  const [wordIdx, setWordIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = TYPEWRITER_WORDS[wordIdx];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && displayed.length < word.length) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), animation.typewriterSpeed);
    } else if (!deleting && displayed.length === word.length) {
      timeout = setTimeout(() => setDeleting(true), animation.typewriterPause);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), animation.typewriterDelete);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % TYPEWRITER_WORDS.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, wordIdx]);

  return (
    <span className="text-amber-brand">
      {displayed}<span className="animate-pulse text-amber-light">|</span>
    </span>
  );
}

export default function HeroSection() {
  const btnPrimary = 'inline-flex items-center font-heading font-bold text-sm bg-amber-brand hover:bg-amber-burn text-ink-void h-12 px-7 rounded-lg transition-colors duration-200';
  const btnOutline = 'inline-flex items-center font-heading font-bold text-sm border text-text-primary hover:bg-amber-faint h-12 px-7 rounded-lg transition-colors duration-200';

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-ink-void pt-20">
      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle, rgba(156,152,137,0.28) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
        WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)',
        maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)',
      }} />
      {/* Amber glow */}
      <div className="absolute top-0 right-0 w-[700px] h-[700px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245,166,35,0.065) 0%, transparent 70%)' }} />
      {/* Navy glow */}
      <div className="absolute bottom-0 left-0 w-[380px] h-[380px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(30,43,107,0.18) 0%, transparent 70%)' }} />

      <div className="relative max-w-[1100px] mx-auto px-5 lg:px-12 py-16">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-8">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-light animate-pulse" />
          <span className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand">
            Content Writing Agency · Est. 2023 · Chennai
          </span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-black text-text-primary leading-[1.08] mb-6"
          style={{ fontSize: 'clamp(54px, 7.2vw, 96px)' }}>
          We write<br />
          <Typewriter /><br />
          that{' '}
          <AnnotatedWord width={94} pathD="M2,10 Q24,4 48,9 Q72,14 92,8" className="italic text-amber-brand">
            rank.
          </AnnotatedWord>
          <span className="text-text-muted text-[0.7em]">↗</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}
          className="font-body text-lg text-text-secondary leading-relaxed max-w-xl mb-10">
          Not a digital marketing agency. Your dedicated content writing partner — helping
          corporates, agencies &amp; web builders publish content that actually converts.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-wrap gap-4 mb-14">
          <Link href="#packages" className={btnPrimary}>See Packages</Link>
          <Link href="#proof" className={btnOutline} style={{ borderColor: colors.border.amber }}>
            View Our Work →
          </Link>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-wrap items-center gap-8 md:gap-14 mb-10">
          <StatCounter end={2000000} suffix="+" label="Words delivered" numberClassName="text-3xl md:text-4xl" immediate />
          <div className="hidden md:block w-px h-10 bg-ink-border" />
          <StatCounter end={150} suffix="+" label="Happy clients" numberClassName="text-3xl md:text-4xl" immediate />
          <div className="hidden md:block w-px h-10 bg-ink-border" />
          <StatCounter end={312} suffix="%" label="Avg ranking improvement" numberClassName="text-3xl md:text-4xl" immediate />
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.55 }}>
          <LiveTicker />
        </motion.div>
      </div>
    </section>
  );
}
