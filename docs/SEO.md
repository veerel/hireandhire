# HIRE n HIRE — SEO Spec
> Reference when building sitemap, robots, metadata, or JSON-LD schemas.

## Per-page Meta Titles
```
/                   Content Writing Agency India | Blog Writing & SEO Content | HIRE n HIRE
/how-we-do-it       How We Write — Our Content Process | HIRE n HIRE
/why-choose-us      Why Choose HIRE n HIRE | Content Writing Partner India
/caas               Content as a Service (CaaS) | Monthly Content Retainer | HIRE n HIRE
/pricing            Content Writing Pricing & Packages | HIRE n HIRE
/proof              Client Results & Testimonials | HIRE n HIRE
/contact            Contact HIRE n HIRE | Get a Content Writing Quote
/blog               Content Writing Blog | Tips & SEO Strategy | HIRE n HIRE
/blog/[slug]        {seo_title from DB} | HIRE n HIRE
/services/[slug]    {Service Name} | Professional Content Writing | HIRE n HIRE
/admin/*            noindex — never indexed
```

## src/lib/seo.ts
```typescript
export const baseMetadata = {
  siteName: 'HIRE n HIRE',
  siteUrl:  'https://hireandhire.in',
  twitterHandle: '@hireandhire',
};
// generateMetadata() for /blog/[slug]:
// → pull seo_title + seo_description from DB
// → fallback: post title + first 160 chars of body
```

## JSON-LD Schemas

### Organization (inject on /)
```typescript
{
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'HIRE n HIRE',
  url: 'https://hireandhire.in',
  logo: 'https://hireandhire.in/images/logo.png',
  description: 'Content writing agency specialising in SEO blogs, web copy, and CaaS.',
  address: { '@type': 'PostalAddress', addressLocality: 'Chennai', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
  sameAs: ['https://linkedin.com/company/hireandhire', 'https://instagram.com/hireandhire'],
}
```

### LocalBusiness (inject on /)
- Same address as above + service area India

### BlogPosting (inject on /blog/[slug])
- author, datePublished, headline, image, description from DB post data

### BreadcrumbList (inject on /blog/[slug] + all inner pages)
- Home > Blog > Post title (for blog posts)
- Home > Page name (for inner pages)

### AggregateRating (inject on /proof)
- Pull avg rating + count from testimonials table WHERE is_visible=1

### Service (inject on each /services/[slug])
- Typed service entity per page

---

## Sitemap (app/sitemap.ts)
Static routes:
- / · /how-we-do-it · /why-choose-us · /caas · /pricing
- /proof · /contact · /blog
- /services/blog-writing · /services/web-copywriting · /services/white-papers
- /services/product-descriptions · /services/email-linkedin

Dynamic: all published blog slugs from DB

Priorities: / = 1.0 · inner pages = 0.8 · blog index = 0.8 · blog posts = 0.7
Change freq: / = weekly · posts = monthly

---

## Robots (app/robots.ts)
```
Allow: /
Disallow: /admin
Disallow: /admin/
Disallow: /admin/*
Disallow: /api/
Sitemap: https://hireandhire.in/sitemap.xml
```

---

## Technical SEO Checklist
- Semantic HTML — correct H1→H6 hierarchy on every page
- Unique meta title + description per page
- Open Graph + Twitter Card tags
- Canonical URLs
- Alt text on all images
- Clean URL slugs — /blog/why-blog-content-fails-to-rank
- HTTPS enforced
- next/image for all images (WebP, lazy load, explicit dimensions)
- Font preload in root layout
- Core Web Vitals targets: LCP <2.5s · INP <100ms · CLS <0.1

---

## Admin SEO Panel Fields (per blog post)
- SEO Title — char counter → red at 60+
- Meta Description — char counter → red at 160+
- Focus Keyword
- URL Slug — auto-generated, manually editable
- OG Image upload
- Live SERP preview — updates as user types title + description
