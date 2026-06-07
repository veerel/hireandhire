// SINGLE SOURCE OF TRUTH for all colours, fonts, and animation tokens.
// Never hardcode any hex value outside this file.

export const colors = {
  amber: {
    light:  '#F5A623',
    brand:  '#E8941A',
    deep:   '#C47510',
    burn:   '#F07848',
    glow:   'rgba(245,166,35,0.14)',
    faint:  'rgba(245,166,35,0.06)',
    pale:   '#FEF6E8',
  },
  navy: {
    deep:   '#0D1540',
    brand:  '#1E2B6B',
    mid:    '#2D3A8C',
    royal:  '#3D52A8',
    pale:   '#EEF0FA',
  },
  ink: {
    void:   '#0A0908',
    deep:   '#111009',
    base:   '#1A1916',
    raised: '#242320',
    border: 'rgba(255,255,255,0.07)',
  },
  text: {
    primary:   '#FAFAF8',
    secondary: 'rgba(250,250,248,0.45)',
    muted:     '#9C9889',
    amber:     '#F5A623',
  },
  emerald: {
    brand:  '#1A7A5E',
    mid:    '#2BA882',
    pale:   '#E8F5F0',
  },
  border: {
    dark:   'rgba(255,255,255,0.07)',
    amber:  'rgba(245,166,35,0.22)',
    navy:   'rgba(30,43,107,0.20)',
    light:  'rgba(28,27,23,0.09)',
  },
} as const;

export const fonts = {
  display: '"Playfair Display", serif',
  heading: '"Syne", sans-serif',
  body:    '"DM Sans", sans-serif',
} as const;

export const animation = {
  fadeUp: {
    hidden:  { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  },
  fadeIn: {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
  },
  stagger: {
    visible: { transition: { staggerChildren: 0.12 } },
  },
  slideRight: {
    hidden:  { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  },
  counterDuration:  1.8,
  marqueeDuration:  22,
  typewriterSpeed:  88,
  typewriterDelete: 44,
  typewriterPause:  1900,
} as const;
