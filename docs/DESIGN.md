# HIRE n HIRE — Design System
> Reference when building any UI component, landing section, or inner page.

## Typography Scale
- **H1 hero:** `clamp(54px, 7.2vw, 96px)` weight 900, Playfair Display, `text.primary`
- **H2 section:** `clamp(34px, 4vw, 54px)` weight 900, Playfair Display, `text.primary`
- **H2 italic accent:** italic, `amber.brand`
- **Inner page H1:** `clamp(44px, 5vw, 72px)` weight 900, Playfair Display
- **Eyebrow:** 11px, weight 700, letter-spacing 0.18em, uppercase, Syne, `amber.brand`
- **Body:** 16px, weight 300–400, line-height 1.8, DM Sans, `text.secondary`
- **Stat numbers:** Syne weight 800, `text.primary`, amber unit suffix
- **Button text:** Syne weight 700–800, letter-spacing 0.04em

## Spacing
- Section padding: `py-28` desktop / `py-16` mobile
- Container: `max-w-[1100px] mx-auto px-12` desktop / `px-5` mobile
- Card padding: `p-7` · Card gap: `gap-4`

## Annotations — SVG Draw-on-Scroll
Words: "rank." (hero) · "better." (position) · "partner" (card) · "Rank" (process step 4) · "great." (CTA)
- Component: `src/components/shared/AnnotatedWord.tsx`
- SVG `<path>` with `stroke-dasharray` + `stroke-dashoffset` = path length
- Trigger: IntersectionObserver → `.drawn` class → CSS transition offset to 0
- Easing: `cubic-bezier(0.4,0,0.2,1)` over 1.2s
- Stroke: `amber.light`, width 3, linecap round, fill none
- Path: `M2,10 Q30,4 60,9 Q90,14 118,8` (scale viewBox to word width)

## Custom Cursor
- Component: `src/components/shared/CustomCursor.tsx`
- Dot: 10px, `amber.brand`, fixed, z-index 9999, translate(-50%,-50%)
- Ring: 36px, `1px solid rgba(245,166,35,0.45)`, lags at 11% lerp
- On hover: dot→16px `amber.burn`, ring→52px
- Desktop only: `@media (pointer: coarse) { display: none }`

## Framer Motion Rules
- All sections: `fadeUp` variant, `whileInView`, `viewport={{ once: true, margin: '-80px' }}`
- Stagger delays: 0.1s / 0.2s / 0.3s / 0.4s via `transition.delay`
- Counters: `useInView` + custom `useCountUp` hook
- Always check `prefers-reduced-motion`

## Navbar Scroll Behaviour
- Starts transparent
- At 60px scroll: background `ink.void`, `backdrop-filter: blur(20px)`, border-bottom `border.dark`
- Transition: 0.4s ease

## shadcn/ui Components
- `Button` — amber CTAs (default), ghost (outline)
- `Card` — admin only (public cards are custom)
- `Dialog` — admin modals
- `Sheet` — mobile nav + admin enquiry expand
- `Tabs` — pricing page toggle
- `Input`, `Textarea`, `Label` — admin forms
- `Badge` — admin status tags
- `Skeleton` — admin loading states
- `Switch` — visibility toggles
- `Separator` — admin sidebar dividers
- `Sonner` — admin toast feedback

## Lucide Icons (only these)
`Pen` `FileText` `MessageSquare` `Package` `BarChart2` `Star` `Eye` `EyeOff`
`Trash2` `Edit` `Plus` `LogOut` `Menu` `X` `ChevronRight` `ArrowUp`
`TrendingUp` `Check` `ChevronDown` `ExternalLink`

## Responsive Breakpoints
- `sm:` 640px · `md:` 768px · `lg:` 1024px · `xl:` 1280px
- Test: 375px (iPhone SE) + 1440px (desktop)
- Bento: 6-col → 2-col tablet → 1-col mobile
- Pricing tabs: cards stack on mobile

## Landing Page — Section Order
| # | Section | Component | Background |
|---|---|---|---|
| 1 | Navbar | `Navbar.tsx` | Transparent → ink.void |
| 2 | Hero | `HeroSection.tsx` | ink.void |
| 3 | Marquee | `MarqueeStrip.tsx` | ink.deep |
| 4 | Position | `PositionSection.tsx` | ink.deep |
| 5 | Services Bento | `ServicesBento.tsx` | ink.base |
| 6 | Authority Break | `AuthoritySection.tsx` | navy.brand |
| 7 | Proof & Results | `ProofSection.tsx` | ink.deep |
| 8 | Packages Preview | `PackagesSection.tsx` | ink.base |
| 9 | Blog Preview | `BlogPreview.tsx` | ink.deep |
| 10 | CTA | `CTASection.tsx` | amber.deep |
| 11 | Footer | `Footer.tsx` | ink.void |

## Hero Section Spec
```
[Eyebrow pill]  ● Content Writing Agency · Est. 2022 · Chennai
[H1 line 1]     We write
[H1 line 2]     {typewriter}     ← cycles service types
[H1 line 3]     that [rank.↗]   ← amber SVG annotation
[Body]          Not a digital marketing agency...
[CTAs]          [See Packages]  [View Our Work →]
[Stats]         2M+ Words  |  150+ Clients  |  312% Ranking improvement
[Ticker]        ● Words written today  48,291  (increments every ~2s)
```
Background: dot grid (28px, rgba(156,152,137,0.28)), amber glow top-right (700px), navy glow bottom-left (380px), noise overlay (opacity 0.022)

## Bento Grid Layout
6-column CSS Grid, 8 cards:
```
[Blog Writing — ink.base — span 2] [Web Copy — ink.raised — span 2] [CaaS — ink.base — span 2]
[2M+ Stat — ink.deep — span 3]    [White Papers — amber.deep — span 3]
[Products — ink.raised — span 2]  [Email/LinkedIn — ink.base — span 2] [150+ Clients — ink.raised — span 2]
```
- Hover: translateY(-4px) + shadow
- Dark cards: amber border-color on hover
- Amber card: ink text, rgba(10,9,8,0.12) tags
- Stat cards: large Playfair number, IntersectionObserver counter

## Packages Section (Landing)
Blog packages only (type='blog') — 3 cards from DB
- Starter Spark `ink.base` ₹4,599
- Growth Engine `ink.raised` ₹7,499 — featured, amber glow
- Authority Builder `ink.base` ₹10,499
Below: "Need more volume? See CaaS Plans →" + "View full pricing →"

## CTA Section
- Background: `amber.deep`
- Ghost watermark: "IMPRESS" Playfair 260px, rgba(0,0,0,0.06), absolute bottom
- Annotation on "great."
- Primary btn: ink.void → navy.brand hover
- Ghost btn: rgba(10,9,8,0.25) border

## Key Design References
- **Ellipsus.app** — dark hero, editorial serif, annotation effects
- **Vercel.com** — dot grid, clean section rhythm
- **Linear.app** — copy-forward, amber used sparingly
- **Stripe.com** — structured pricing, trustworthy
