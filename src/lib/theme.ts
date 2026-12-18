// SINGLE SOURCE OF TRUTH for all colours, fonts, and animation tokens.
// Never hardcode any hex value outside this file.

// LIGHT THEME (Dec 2026 rebrand). Token names are kept from the original
// dark theme so components did not need restructuring:
//   amber.*  = brand accent  → now the logo blue (#005ED0) scale
//   ink.*    = surfaces      → now white / soft blue-grey tints
//   text.*   = text on surfaces → now navy ink
//   onBrand.* = text/overlays placed ON a solid brand-blue background
export const colors = {
  amber: {
    light:  '#3B86E8',
    brand:  '#005ED0',
    deep:   '#004FB0',
    burn:   '#004BA8',
    glow:   'rgba(0,94,208,0.12)',
    faint:  'rgba(0,94,208,0.06)',
    shadow: 'rgba(0,94,208,0.22)',
    fill:   '#005ED0',               // card hover fill (= brand)
    fillShadow: 'rgba(0,94,208,0.55)',
    pale:   '#E8F1FD',
  },
  navy: {
    deep:   '#0B1B3A',
    brand:  '#123D8F',
    mid:    '#2A5CC4',
    royal:  '#3D72D9',
    pale:   '#EAF1FC',
  },
  ink: {
    void:   '#FFFFFF',
    deep:   '#F5F8FD',
    base:   '#EEF3FB',
    raised: '#E5EDF8',
    border: 'rgba(11,27,58,0.10)',
    dot:    'rgba(11,27,58,0.16)',
  },
  text: {
    primary:   '#0B1B3A',
    secondary: 'rgba(11,27,58,0.66)',
    muted:     '#5F6C84',
    amber:     '#005ED0',
  },
  onBrand: {
    text:   '#FFFFFF',
    soft:   'rgba(255,255,255,0.80)',
    muted:  'rgba(255,255,255,0.62)',
    tint:   'rgba(255,255,255,0.16)',
    ghost:  'rgba(255,255,255,0.08)',
  },
  emerald: {
    brand:  '#1A7A5E',
    mid:    '#2BA882',
    pale:   '#E8F5F0',
  },
  border: {
    dark:   'rgba(11,27,58,0.10)',
    amber:  'rgba(0,94,208,0.28)',
    navy:   'rgba(18,61,143,0.20)',
    light:  'rgba(11,27,58,0.09)',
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
