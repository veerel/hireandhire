# HIRE n HIRE — Claude Code Project Context

> Full specs split across /docs/ — reference only what you need per session.
> docs/DESIGN.md · docs/PAGES.md · docs/DATABASE.md · docs/ADMIN.md · docs/SEO.md · docs/CONTENT.md

---

## Project Identity
- **Client:** Hire n Hire — Content Writing Agency, Chennai, India
- **Tagline:** Express to Impress · Founded 2022
- **Positioning:** Content writing agency — NOT a digital marketing agency
- **Clients:** Corporates, marketing agencies, web builders

## What We Are Building
1. **Public site** — dark-theme landing page + 7 inner pages + blog
2. **Admin CMS** — single-user dashboard for blogs, testimonials, packages, enquiries
3. **All pages** are server-rendered for SEO

---

## Tech Stack — Non-Negotiable

| Layer | Technology | Notes |
|---|---|---|
| Framework | Next.js 15 App Router | SSR + API Routes + Middleware |
| Language | TypeScript strict | All files `.ts` or `.tsx` — no `any` |
| Styling | Tailwind CSS v4 | CSS-first — `@theme` block in `globals.css`, no `tailwind.config.ts` |
| Animation | Framer Motion | Scroll reveals, counters, stagger |
| UI | shadcn/ui | Primary component library |
| Icons | Lucide React | ONLY icon library — no others |
| Database | MySQL + mysql2 | Raw SQL only — NO ORM, NO Prisma |
| Auth | NextAuth.js v5 | JWT + HttpOnly cookies |
| Rich Text | TipTap | Admin blog editor only |
| Fonts | Google Fonts | Playfair Display + Syne + DM Sans |

---

## CRITICAL — Single Source of Truth for Colours
`src/lib/theme.ts` is THE ONLY place hex values live.
**Never hardcode hex anywhere else.** The `@theme` block in `globals.css` must mirror it exactly.

```typescript
// src/lib/theme.ts
export const colors = {
  amber: {
    light:  '#F5A623', brand:  '#E8941A', deep:   '#C47510',
    burn:   '#F07848', glow:   'rgba(245,166,35,0.14)',
    faint:  'rgba(245,166,35,0.06)', pale: '#FEF6E8',
  },
  navy:  { deep: '#0D1540', brand: '#1E2B6B', mid: '#2D3A8C', royal: '#3D52A8', pale: '#EEF0FA' },
  ink:   { void: '#0A0908', deep: '#111009', base: '#1A1916', raised: '#242320' },
  text:  { primary: '#FAFAF8', secondary: 'rgba(250,250,248,0.45)', muted: '#9C9889', amber: '#F5A623' },
  emerald: { brand: '#1A7A5E', mid: '#2BA882', pale: '#E8F5F0' },
  border: { dark: 'rgba(255,255,255,0.07)', amber: 'rgba(245,166,35,0.22)', navy: 'rgba(30,43,107,0.20)', light: 'rgba(28,27,23,0.09)' },
} as const;

export const fonts = {
  display: '"Playfair Display", serif',
  heading: '"Syne", sans-serif',
  body:    '"DM Sans", sans-serif',
} as const;

export const animation = {
  fadeUp:     { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } } },
  fadeIn:     { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } } },
  stagger:    { visible: { transition: { staggerChildren: 0.12 } } },
  slideRight: { hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } } },
  counterDuration: 1.8, marqueeDuration: 22,
  typewriterSpeed: 88, typewriterDelete: 44, typewriterPause: 1900,
} as const;
```

`globals.css` `@theme` block must have all these as `--color-*` and `--font-*` variables.

---

## Navbar
```
[HIRE n HIRE] [Services▾] [How We Do It] [Why Choose Us] [CaaS] [Pricing] [Blog] [Proof] [Contact] [Start Writing→]
```
- Services dropdown → 6 service pages at `/services/[slug]`
- Start Writing → `/contact`
- Admin Login → footer only → `/admin/login`
- Mobile: hamburger → shadcn Sheet
- Scroll: transparent → `ink.void` + blur(20px) at 60px

---

## Route Map
```
/                   Landing page
/how-we-do-it       Process page
/why-choose-us      Differentiators
/caas               CaaS feature + pricing
/pricing            Tab toggle — blog packages / CaaS plans
/blog               Blog index
/blog/[slug]        Individual post (SSR)
/proof              SERP gallery + testimonials
/contact            Contact form
/services/[slug]    Individual service (5 slugs)
/admin/login        Public — noindex
/admin/dashboard    Protected
/admin/enquiries    Protected
/admin/blogs        Protected
/admin/testimonials Protected
/admin/packages     Protected
```

---

## Dark Theme Rules
- Every public page background starts at `ink.void`
- Section rotation: `ink.void` → `ink.deep` → `navy.brand`
- Cards: `ink.base` or `ink.raised` only — never white/light on public pages
- Only exceptions: amber CTA section + admin dashboard

---

## Code Quality Rules
1. TypeScript strict — no `any`, all props typed
2. DB calls only via API routes — never in components
3. Server Components by default — `'use client'` only for interactive elements
4. try/catch + fallback UI on all data-fetched sections
5. `<Skeleton>` on every admin data-fetched section
6. No inline styles — Tailwind only (except CSS custom property animation values)
7. Never hardcode hex outside `theme.ts`
8. Always `next/image` — never `<img>`
9. Always `?` parameterised SQL — no string concatenation
10. DOMPurify on all Tiptap HTML before save AND render

---

## Build Order
1. Config — `globals.css` @theme, root layout, `theme.ts`
2. Database — migrations, seed script, test connection
3. Auth — NextAuth, middleware, login page
4. Shared components — Cursor, Navbar, Footer, AnnotatedWord, SectionWrapper, StatCounter, LiveTicker, PageHero
5. Landing page — Hero → Marquee → Position → Bento → Authority → Proof → Packages → Blog Preview → CTA
6. Inner pages — how-we-do-it → why-choose-us → caas → pricing → proof → contact → services/[slug]
7. Blog — /blog index + /blog/[slug]
8. SEO — sitemap.ts, robots.ts, JSON-LD
9. Admin layout — sidebar + layout
10. Admin modules — Dashboard → Enquiries → Blogs → Testimonials → Packages
11. API routes — all CRUD + JWT verification
12. Polish — animations, mobile, error handling, skeletons

---

## What NOT To Do
- ❌ No ORM — mysql2 raw SQL only
- ❌ No hex values outside `theme.ts`
- ❌ No light/white backgrounds on public pages
- ❌ No FAQ section on landing page
- ❌ No WhatsApp enquiry source tracking
- ❌ No multiple admin roles — single admin only
- ❌ No localStorage or sessionStorage
- ❌ No icons other than lucide-react
- ❌ No missing Skeleton states in admin
- ❌ No unsanitised Tiptap HTML rendering
- ❌ No secrets in codebase — `.env.local` only
- ❌ No `<img>` tags — next/image always
- ❌ No MySQL UUID() — use crypto.randomUUID()
- ❌ No indexing /admin/* routes
- ❌ No CaaS packages on landing page (blog only)
- ❌ No pricing on /services/[slug] pages

---

## Environment Variables
```bash
DATABASE_URL=mysql://root:password@localhost:3306/hireandhire
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=<openssl rand -base64 32>
```

---

## Deployment
- **Staging:** Vercel + PlanetScale (MySQL-compatible)
- **Production:** cPanel + PM2 + reverse proxy to port 3000
- Run migrations via phpMyAdmin, then `node scripts/seed-admin.js`

---

## Build Progress

### ✅ Done
- Project scaffold (Next.js 15, TypeScript, Tailwind v4)
- Dependencies installed
- theme.ts + globals.css @theme block
- Folder structure
- Migration SQL files (PostgreSQL via pg driver, $1 params)
- Middleware (JWT guard on /admin/*)
- Auth layer (NextAuth v5 — Credentials provider, JWT, HttpOnly cookies)
- Admin login page (`/admin/login`)
- Shared components: Navbar (full nav + Services dropdown), Footer, CustomCursor, StatCounter, LiveTicker, AnnotatedWord, SectionWrapper
- Landing page (Hero, Marquee, Position, ServicesBento, Authority, Proof, Packages, BlogPreview, CTA)
- Blog pages: `/blog` index + `/blog/[slug]` SSR post
- SEO: seo.ts, sitemap.ts, robots.ts, JSON-LD schemas
- Admin layout (SessionProvider + sidebar)
- Admin modules: Dashboard, Enquiries, Blogs (TipTap), Testimonials, Packages
- API routes: /api/blogs (CRUD), /api/testimonials (CRUD), /api/packages (CRUD), /api/enquiries (CRUD)
- sanitize.ts (XSS-safe HTML for Tiptap)
- Inner pages: /how-we-do-it, /why-choose-us, /caas, /pricing (tab toggle), /proof (SERP gallery + testimonials), /contact (form → API)
- Services pages: /services/[slug] for all 5 service slugs

### 🔄 In Progress / Notes
- DB driver: uses `mysql2/promise` with `?` params — DATABASE_URL format: `mysql://user:pass@host:3306/hireandhire`
- (public)/page.tsx intentionally has no default export (stub) — real homepage is app/page.tsx

### ⏳ To Do (Polish)
- Run migrations + seed admin user against a live DB
- Test all forms end-to-end
- Mobile QA on inner pages
- Image assets (logo, OG images at /public/images/)

---

*Stack: Next.js 15 · TS · Tailwind v4 · Framer Motion · MySQL · NextAuth v5 · Tiptap · Vercel (staging) · cPanel (prod)*
*Full specs: /docs/ folder*