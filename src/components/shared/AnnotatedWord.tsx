'use client';

import { useRef, useEffect, useState } from 'react';
import { colors } from '@/lib/theme';

interface AnnotatedWordProps {
  children: React.ReactNode;
  className?: string;
  pathD?: string;
  width?: number;
  height?: number;
}

const DEFAULT_PATH = 'M2,10 Q30,4 60,9 Q90,14 118,8';

export default function AnnotatedWord({
  children,
  className,
  pathD = DEFAULT_PATH,
  width = 120,
  height = 16,
}: AnnotatedWordProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { rootMargin: '-60px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const p = pathRef.current;
    if (!p) return;
    const len = p.getTotalLength();
    p.style.strokeDasharray = String(len);
    p.style.strokeDashoffset = visible ? '0' : String(len);
    p.style.transition = visible ? 'stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)' : 'none';
  }, [visible]);

  return (
    <span ref={ref} className={`relative inline-block ${className ?? ''}`}>
      {children}
      <svg
        aria-hidden
        className="absolute left-0 -bottom-1 pointer-events-none overflow-visible"
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        fill="none"
      >
        <path
          ref={pathRef}
          d={pathD}
          stroke={colors.amber.light}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
