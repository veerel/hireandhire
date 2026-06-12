import type { MetadataRoute } from 'next';
import { query } from '@/lib/db';
import { SITE_URL } from '@/lib/seo';
import type { DbBlog } from '@/types';

const SERVICE_SLUGS = [
  'blog-writing', 'web-copywriting', 'white-papers', 'product-descriptions',
  'email-linkedin', 'seo-content', 'case-studies', 'landing-pages',
  'thought-leadership', 'content-subscription',
];

const STATIC_PAGES: MetadataRoute.Sitemap = [
  { url: SITE_URL,                          lastModified: new Date(), changeFrequency: 'weekly',  priority: 1.0 },
  { url: `${SITE_URL}/services`,            lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
  { url: `${SITE_URL}/how-we-do-it`,        lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${SITE_URL}/why-choose-us`,       lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${SITE_URL}/caas`,                lastModified: new Date(), changeFrequency: 'monthly', priority: 0.85 },
  { url: `${SITE_URL}/pricing`,             lastModified: new Date(), changeFrequency: 'monthly', priority: 0.85 },
  { url: `${SITE_URL}/proof`,               lastModified: new Date(), changeFrequency: 'monthly', priority: 0.75 },
  { url: `${SITE_URL}/blog`,                lastModified: new Date(), changeFrequency: 'weekly',  priority: 0.8 },
  { url: `${SITE_URL}/contact`,             lastModified: new Date(), changeFrequency: 'yearly',  priority: 0.7 },
  ...SERVICE_SLUGS.map((slug) => ({
    url: `${SITE_URL}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  })),
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let blogEntries: MetadataRoute.Sitemap = [];

  try {
    const blogs = await query<Pick<DbBlog, 'slug' | 'updated_at'>>(
      "SELECT slug, updated_at FROM blogs WHERE status = 'published'"
    );
    blogEntries = blogs.map((b) => ({
      url: `${SITE_URL}/blog/${b.slug}`,
      lastModified: new Date(b.updated_at),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));
  } catch {
    // DB unavailable at build time — sitemap still includes all static routes
  }

  return [...STATIC_PAGES, ...blogEntries];
}
