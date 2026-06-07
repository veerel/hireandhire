'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { animation } from '@/lib/theme';
import { cn } from '@/lib/utils';

interface StatCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  label: string;
  className?: string;
  numberClassName?: string;
}

export default function StatCounter({
  end,
  suffix = '',
  prefix = '',
  label,
  className,
  numberClassName,
}: StatCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const started = useRef(false);

  useEffect(() => {
    if (!isInView || started.current) return;
    started.current = true;
    const duration = animation.counterDuration * 1000;
    const startTime = performance.now();
    function easeOut(t: number) { return 1 - Math.pow(1 - t, 3); }
    function tick(now: number) {
      const p = Math.min((now - startTime) / duration, 1);
      setCount(Math.round(easeOut(p) * end));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [isInView, end]);

  return (
    <div ref={ref} className={cn('text-center', className)}>
      <p className={cn('font-heading font-extrabold text-text-primary', numberClassName)}>
        {prefix}{count.toLocaleString('en-IN')}<span className="text-amber-brand">{suffix}</span>
      </p>
      <p className="font-body text-sm text-text-secondary mt-1">{label}</p>
    </div>
  );
}
