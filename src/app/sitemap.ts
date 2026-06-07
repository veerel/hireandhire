import type { MetadataRoute } from 'next';
import { query } from '@/lib/db';
import { SITE_URL } from '@/lib/seo';
import type { DbBlog } from '@/types';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let blogEntries: MetadataRoute.Sitemap = [];

  try {
    const blogs = await query<Pick<DbBlog, 'slug' | 'updated_at'>>(
      "SELECT slug, updated_at FROM blogs WHERE status = 'published'"
    );
    blogEntries = blogs.map((b) => ({
      url: `${SITE_URL}/blog/${b.slug}`,
      lastModified: new Date(b.updated_at),
      changeFrequency: 'monthly',
      priority: 0.7,
    }));
  } catch {
    // DB unavailable at build time — sitemap still includes static routes
  }

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...blogEntries,
  ];
}
