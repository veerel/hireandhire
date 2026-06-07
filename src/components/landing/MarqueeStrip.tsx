import { animation, colors } from '@/lib/theme';

const ITEMS = [
  'Blog Articles', 'SEO Content', 'Web Copywriting', 'Content as a Service',
  'White Papers', 'Product Descriptions', 'Email Sequences', 'LinkedIn Content',
];

export default function MarqueeStrip() {
  // Duplicate list for seamless loop
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div
      className="overflow-hidden py-4 border-y"
      style={{
        background: colors.ink.deep,
        borderColor: colors.ink.border,
      }}
    >
      <div
        className="flex gap-0 whitespace-nowrap"
        style={{
          animation: `marquee ${animation.marqueeDuration}s linear infinite`,
          width: 'max-content',
        }}
      >
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-3 pr-8">
            <span
              className="inline-block w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ background: colors.amber.light }}
            />
            <span className="font-heading text-sm font-semibold text-text-secondary uppercase tracking-widest">
              {item}
            </span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
