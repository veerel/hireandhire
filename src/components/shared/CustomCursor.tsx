'use client';

import { useEffect, useRef, useState } from 'react';
import { colors } from '@/lib/theme';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let ringX = 0, ringY = 0;
    let raf: number;

    function onMove(e: MouseEvent) {
      const { clientX: x, clientY: y } = e;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${x}px,${y}px)`;
      }
      // Lerp ring toward cursor
      function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }
      function animate() {
        ringX = lerp(ringX, x, 0.11);
        ringY = lerp(ringY, y, 0.11);
        if (ringRef.current) {
          ringRef.current.style.transform = `translate(${ringX}px,${ringY}px)`;
        }
        raf = requestAnimationFrame(animate);
      }
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(animate);
    }

    function onOver(e: MouseEvent) {
      const target = e.target as HTMLElement;
      setHovered(!!(target.closest('a, button, [role="button"], [data-cursor-hover]')));
    }

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  const dotSize = hovered ? 16 : 10;
  const ringSize = hovered ? 52 : 36;
  const dotColor = hovered ? colors.amber.burn : colors.amber.brand;

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9999] will-change-transform"
        style={{
          width: dotSize,
          height: dotSize,
          borderRadius: '50%',
          background: dotColor,
          marginLeft: -(dotSize / 2),
          marginTop: -(dotSize / 2),
          transition: 'width .15s, height .15s, background .15s, margin .15s',
        }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9998] will-change-transform"
        style={{
          width: ringSize,
          height: ringSize,
          borderRadius: '50%',
          border: `1px solid ${colors.amber.brand}73`,
          marginLeft: -(ringSize / 2),
          marginTop: -(ringSize / 2),
          transition: 'width .2s, height .2s, margin .2s',
        }}
      />
      <style>{`@media (pointer: coarse) { .cursor-dot, .cursor-ring { display: none !important; } }`}</style>
    </>
  );
}
