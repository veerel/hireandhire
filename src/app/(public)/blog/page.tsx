import Link from 'next/link';
import Image from 'next/image';
import { query } from '@/lib/db';
import { formatDate } from '@/lib/utils';
import { blogIndexMetadata } from '@/lib/seo';
import { colors } from '@/lib/theme';
import type { DbBlog } from '@/types';
import type { Metadata } from 'next';

export const metadata: Metadata = blogIndexMetadata;

const CATEGORIES = ['All', 'SEO', 'Strategy', 'Writing', 'Case Study', 'CaaS'];

async function getBlogs(): Promise<DbBlog[]> {
  try {
    return await query<DbBlog>(
      `SELECT id, title, slug, cover_image_url, category, published_at, seo_description, author_name
       FROM blogs WHERE status = 'published' ORDER BY published_at DESC`
    );
  } catch {
    return [];
  }
}

export default async function BlogIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const allBlogs = await getBlogs();
  const blogs =
    category && category !== 'All'
      ? allBlogs.filter((b) => b.category === category)
      : allBlogs;

  return (
    <div className="min-h-screen bg-ink-void">
      {/* Hero */}
      <section className="pt-28 pb-16 bg-ink-deep border-b border-ink-border">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            HIRE n HIRE Blog
          </p>
          <h1 className="font-display font-black text-text-primary mb-4"
            style={{ fontSize: 'clamp(34px, 4vw, 54px)' }}>
            Content writing insights.
          </h1>
          <p className="font-body text-lg text-text-secondary max-w-xl">
            Practical SEO tips, content strategy, and case studies from our team.
          </p>
        </div>
      </section>

      {/* Filter bar */}
      <div className="sticky top-16 z-40 border-b border-ink-border bg-ink-void/90 backdrop-blur-md">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12 py-3 flex gap-2 overflow-x-auto">
          {CATEGORIES.map((cat) => {
            const active = (!category && cat === 'All') || category === cat;
            return (
              <Link
                key={cat}
                href={cat === 'All' ? '/blog' : `/blog?category=${cat}`}
                className="flex-shrink-0 font-heading text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full transition-all"
                style={{
                  background: active ? colors.amber.brand : 'transparent',
                  color: active ? colors.ink.void : colors.text.muted,
                  border: `1px solid ${active ? colors.amber.brand : colors.ink.border}`,
                }}
              >
                {cat}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-[1100px] mx-auto px-5 lg:px-12 py-16">
        {blogs.length === 0 ? (
          <p className="font-body text-center text-text-secondary py-20">No posts yet. Check back soon.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog) => (
              <Link
                key={blog.id}
                href={`/blog/${blog.slug}`}
                className="group rounded-xl overflow-hidden border flex flex-col hover:-translate-y-1 transition-transform duration-300"
                style={{ background: colors.ink.raised, borderColor: colors.ink.border }}
              >
                <div className="relative h-48 bg-ink-base overflow-hidden">
                  {blog.cover_image_url ? (
                    <Image
                      src={blog.cover_image_url}
                      alt={blog.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center"
                      style={{ background: colors.ink.border }}>
                      <span className="text-4xl">✍️</span>
                    </div>
                  )}
                  {blog.category && (
                    <span className="absolute top-3 left-3 font-heading text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded"
                      style={{ background: colors.amber.brand, color: colors.ink.void }}>
                      {blog.category}
                    </span>
                  )}
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h2 className="font-display font-bold text-base text-text-primary leading-snug mb-2 group-hover:text-amber-brand transition-colors line-clamp-2">
                    {blog.title}
                  </h2>
                  {blog.seo_description && (
                    <p className="font-body text-sm text-text-secondary leading-relaxed line-clamp-2 flex-1">
                      {blog.seo_description}
                    </p>
                  )}
                  <div className="flex items-center justify-between mt-4">
                    <p className="font-body text-xs text-text-muted">
                      {blog.published_at ? formatDate(blog.published_at) : ''}
                    </p>
                    <span className="font-heading text-xs font-bold text-amber-brand">Read →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
