'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { cn } from '@/lib/utils';

interface StatCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  label: string;
  className?: string;
  numberClassName?: string;
  immediate?: boolean; // start on mount without waiting for scroll
}

function formatCount(n: number, end: number): string {
  if (end >= 1_000_000) {
    const m = n / 1_000_000;
    return m >= 1 ? m.toFixed(1).replace('.0', '') + 'M' : Math.round(n / 1_000) + 'K';
  }
  if (end >= 10_000) return Math.round(n / 1_000).toFixed(0) + 'K';
  return String(n);
}

const DURATION = 2800; // ms — slower, smoother

export default function StatCounter({
  end,
  suffix = '',
  prefix = '',
  label,
  className,
  numberClassName,
  immediate = false,
}: StatCounterProps) {
  const [count, setCount] = useState(0);
  const ref      = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '0px' });
  const started  = useRef(false);

  const shouldStart = immediate ? true : isInView;

  useEffect(() => {
    if (!shouldStart || started.current) return;
    started.current = true;

    // Small initial delay so the page finishes painting before counting starts
    const delay = immediate ? 400 : 0;

    const timer = setTimeout(() => {
      const startTime = performance.now();
      function easeOut(t: number) { return 1 - Math.pow(1 - t, 3); }
      function tick(now: number) {
        const p = Math.min((now - startTime) / DURATION, 1);
        setCount(Math.round(easeOut(p) * end));
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }, delay);

    return () => clearTimeout(timer);
  }, [shouldStart, end, immediate]);

  return (
    <div ref={ref} className={cn('text-center', className)}>
      <p
        className={cn('font-heading font-extrabold text-text-primary tabular-nums', numberClassName)}
        suppressHydrationWarning
      >
        {prefix}{formatCount(count, end)}<span className="text-amber-brand">{suffix}</span>
      </p>
      <p className="font-body text-sm text-text-secondary mt-1">{label}</p>
    </div>
  );
}
