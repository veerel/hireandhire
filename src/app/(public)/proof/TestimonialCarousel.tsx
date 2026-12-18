'use client';

import { Star } from 'lucide-react';
import { colors } from '@/lib/theme';
import type { DbTestimonial } from '@/types';

export default function TestimonialCarousel({ testimonials }: { testimonials: DbTestimonial[] }) {
  const doubled = [...testimonials, ...testimonials];

  return (
    <div className="overflow-hidden -mx-5 lg:-mx-12 px-5 lg:px-12">
      <div
        className="flex gap-5"
        style={{
          animation: 'proof-testimonial-scroll 32s linear infinite',
          width: 'max-content',
        }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.animationPlayState = 'paused'; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.animationPlayState = 'running'; }}
      >
        {doubled.map((t, i) => (
          <div
            key={i}
            className="card-hover rounded-xl border p-6 flex flex-col gap-4 flex-shrink-0"
            style={{
              width: '320px',
              background: colors.ink.raised,
              borderColor: colors.ink.border,
            }}
          >
            <div className="flex gap-0.5">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star key={j} size={13} className="fill-amber-brand text-amber-brand" />
              ))}
            </div>

            <p className="font-body text-sm text-text-secondary leading-relaxed flex-1 italic">
              &ldquo;{t.quote}&rdquo;
            </p>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full flex items-center justify-center font-heading font-bold text-xs text-ink-void shrink-0"
                style={{ background: colors.amber.brand }}>
                {t.avatar_initials || t.author_name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <p className="font-heading font-bold text-sm text-text-primary">{t.author_name}</p>
                {(t.author_role || t.author_company) && (
                  <p className="font-body text-xs text-text-muted">
                    {t.author_role}{t.author_company ? ` · ${t.author_company}` : ''}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes proof-testimonial-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
