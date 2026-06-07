# HIRE n HIRE — Inner Pages Spec
> Reference when building any inner page.

## /how-we-do-it — Process Page
**Meta:** `How We Write — Our Content Process | HIRE n HIRE`
**SEO:** "content writing agency process" · "how does content writing work"

1. Hero — "From brief to published in days" — annotation on "days"
2. 4-step process (expanded) — each step: title, description, what client provides, what we deliver, timeline
   - Step 1: Submit Brief — 3-minute intake form
   - Step 2: We Research — keywords, SERP intent, competition
   - Step 3: Draft Delivered — SEO-ready, within SLA
   - Step 4: Publish & Rank — go live, monitor, iterate
3. Delivery timelines — Blog (5d) · Web Copy (7d) · White Paper (14d) · Product Desc (3d)
4. What makes a good brief — checklist card, amber accents
5. Revision policy — plain language, no legalese
6. CTA → /contact and /pricing

---

## /why-choose-us — Differentiators Page
**Meta:** `Why Choose HIRE n HIRE | Content Writing Partner India`
**SEO:** "best content writing agency India" · "why hire content writing agency"

1. Hero — "Not an agency. A partner."
2. 6 differentiator cards:
   - Content-only focus · SEO-first · Zero briefing overhead
   - Dedicated writers · White-label available · 2+ years proven
3. Comparison table:

| Feature | HIRE n HIRE | Freelancer | Full-service Agency |
|---|---|---|---|
| Content expertise | Specialist | Variable | Generalist |
| Cost | Mid-range | Low–High | High |
| Turnaround | 3–7 days | Variable | 7–14 days |
| SEO knowledge | Built-in | Variable | Add-on |
| Quality consistency | High | Variable | Medium |
| Scalability | High | Low | Medium |
| White-label | ✓ | ✗ | Rare |

4. Who we work with — 3 cards: Corporates · Agencies · Web Builders
5. Stats strip — animated counters
6. CTA → /contact and /pricing

---

## /caas — CaaS Feature Page
**Meta:** `Content as a Service (CaaS) | Monthly Content Retainer | HIRE n HIRE`
**SEO:** "content as a service India" · "monthly content writing retainer"

1. Hero — "Content on autopilot."
2. What's included — word quota, all formats, dedicated writer, revisions, strategy call
3. How it works — 3 steps: Onboard → Brief Once → Receive Monthly
4. Who it's for — 3 cards: Agencies · Corporates · Web Builders
5. CaaS vs per-article comparison table
6. CaaS Plans — 3 cards from DB (type='caas'):
   - Starter Plus ₹13,499 · 10,000–15,000 words · ₹1.2–1.35/word
   - Growth Deck ₹21,999 · 20,000–25,000 words · ₹0.88–1.1/word · **Featured**
   - Growth Vault ₹27,999 · Scalable · <₹0.85/word
   - Note: "Rates are preset, custom packages welcome"
   - CaaS cards show `word_range` and `price_per_word` fields
7. CTA → /contact?service=caas

---

## /pricing — Pricing Page (Tab Toggle)
**Meta:** `Content Writing Pricing & Packages | HIRE n HIRE`
**SEO:** "content writing packages India" · "blog writing pricing India"

Tab toggle — shadcn Tabs component, `'use client'` for tabs only:
- Default: "Blog Packages" tab — fetches ?type=blog
- Second: "CaaS Plans" tab — fetches ?type=caas
- URL hash: /pricing#blog and /pricing#caas (deep-linkable)

**Blog Packages tab:**
- Starter Spark ₹4,599 · 4 blogs/mo
- Growth Engine ₹7,499 · 6–8 blogs/mo · Featured
- Authority Builder ₹10,499 · 10–12 blogs/mo

**CaaS Plans tab:**
- Starter Plus ₹13,499 · 10,000–15,000 words
- Growth Deck ₹21,999 · 20,000–25,000 words · Featured
- Growth Vault ₹27,999 · Scalable

Below both tabs:
- Full comparison table (all features side by side)
- "Not sure which plan?" — 3-question helper → recommends plan
- Per-article pricing note
- CaaS tab: "Want to understand CaaS? Read the guide →/caas"
- CTA → /contact with plan pre-filled

---

## /blog — Blog Index
**Meta:** `Content Writing Blog | Tips & SEO Strategy | HIRE n HIRE`
**SEO:** "content writing tips" · "SEO content strategy blog"

1. Hero — "We write about writing."
2. Category filter tabs — All · SEO · Strategy · Writing · Case Study · CaaS (client-side)
3. Featured post — latest published, large hero card
4. Post grid — 3-column, 6 per page, pagination
5. Posts from DB (status='published'), newest first

### /blog/[slug] — Individual Post
- Full SSR, `generateMetadata()` from DB seo_title + seo_description
- Cover image, category badge, read time (wordCount/200 min)
- Tiptap HTML via `dangerouslySetInnerHTML` — DOMPurify sanitise first
- BreadcrumbList schema + BlogPosting JSON-LD
- Related posts (same category, last 3)
- CTA strip → /contact

---

## /proof — Results & Testimonials
**Meta:** `Client Results & Testimonials | HIRE n HIRE`
**SEO:** "content writing agency reviews India"

1. Hero — "First page, every time." + stats strip
2. SERP gallery — 3-column grid, all blurred, hover to reveal, emerald badges, animated bars
3. Full testimonials — all visible from DB, ordered by display_order
4. Industry breakdown visual
5. AggregateRating schema from testimonials table
6. CTA → /pricing and /contact

---

## /contact — Contact Page
**Meta:** `Contact HIRE n HIRE | Get a Content Writing Quote`
**SEO:** "hire content writer India" · "content writing agency contact Chennai"

1. Hero — "Let's write something great."
2. Form: Name* · Email* · Phone · Service (dropdown) · Message* → POST /api/enquiries
   - Service options: Blog Writing · Web Copy · CaaS · White Papers · Product Descriptions · Email & LinkedIn · Other
3. Success: amber animated confirmation, no reload, form resets
4. "We respond within 24 hours on business days"
5. Email + LinkedIn direct links
6. 3 inline pre-sale questions

URL param: /contact?service=caas pre-selects dropdown

---

## /services/[slug] — Individual Service Pages
Slugs: `blog-writing` · `web-copywriting` · `white-papers` · `product-descriptions` · `email-linkedin`
(CaaS → /caas directly, no /services/caas)
**Meta:** `[Service Name] | Professional Content Writing | HIRE n HIRE`

Each page:
1. Hero — service name + one-line value prop
2. What's included
3. Who it's for
4. What to expect / sample output
5. "See our packages →" link to /pricing
6. CTA → /contact?service=[slug]
