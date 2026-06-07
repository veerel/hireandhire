'use client';

import { motion, type Variants } from 'framer-motion';
import { animation } from '@/lib/theme';
import { cn } from '@/lib/utils';

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  id?: string;
  variants?: Variants;
  stagger?: boolean;
}

export default function SectionWrapper({
  children,
  className,
  style,
  id,
  variants = animation.fadeUp,
  stagger = false,
}: SectionWrapperProps) {
  const v = stagger
    ? { hidden: variants.hidden, visible: { ...(variants.visible as object), ...(animation.stagger.visible as object) } }
    : variants;

  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={v}
      className={cn('relative', className)}
      style={style}
    >
      {children}
    </motion.section>
  );
}

export function FadeChild({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div variants={animation.fadeUp} transition={{ delay }} className={className}>
      {children}
    </motion.div>
  );
}
