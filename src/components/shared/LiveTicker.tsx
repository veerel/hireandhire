'use client';

import { useEffect, useRef, useState } from 'react';

const BASE_WORDS = 41_200;
const INTERVAL_MS = 2100;

export default function LiveTicker() {
  const [count, setCount] = useState(BASE_WORDS);
  const ref = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    ref.current = setInterval(() => {
      setCount((c) => c + Math.floor(Math.random() * 8) + 4);
    }, INTERVAL_MS);
    return () => { if (ref.current) clearInterval(ref.current); };
  }, []);

  return (
    <div className="flex items-center gap-3">
      <span className="inline-block w-2 h-2 rounded-full bg-amber-brand animate-pulse" />
      <span className="font-body text-sm text-text-secondary">
        Words written today&nbsp;
        <span className="font-heading font-bold text-amber-light tabular-nums" suppressHydrationWarning>
          {count.toLocaleString()}
        </span>
      </span>
    </div>
  );
}
