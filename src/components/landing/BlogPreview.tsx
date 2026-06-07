import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { query } from '@/lib/db';
import { formatDate } from '@/lib/utils';
import { colors } from '@/lib/theme';
import type { DbBlog } from '@/types';

async function getLatestBlogs(): Promise<DbBlog[]> {
  try {
    return await query<DbBlog>(
      `SELECT id, title, slug, cover_image_url, category, published_at, seo_description
       FROM blogs WHERE status = 'published'
       ORDER BY published_at DESC LIMIT 3`
    );
  } catch {
    return [];
  }
}

export default async function BlogPreview() {
  const blogs = await getLatestBlogs();

  if (blogs.length === 0) return null;

  return (
    <section
      className="py-28"
      style={{ background: colors.ink.deep }}
    >
      <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-3">
              From the Blog
            </p>
            <h2
              className="font-display font-black text-text-primary leading-tight"
              style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}
            >
              Content worth reading.
            </h2>
          </div>
          <Link
            href="/blog"
            className="hidden md:flex items-center gap-2 font-heading text-sm font-bold text-amber-brand hover:gap-3 transition-all"
          >
            View all posts <ArrowRight size={16} />
          </Link>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
          {blogs.map((blog) => (
            <Link
              key={blog.id}
              href={`/blog/${blog.slug}`}
              className="group flex-shrink-0 w-72 md:w-auto snap-start rounded-xl overflow-hidden border hover:-translate-y-1 transition-transform duration-300 flex flex-col"
              style={{ background: colors.ink.raised, borderColor: colors.ink.border }}
            >
              {/* Cover image */}
              <div className="relative h-44 bg-ink-base overflow-hidden">
                {blog.cover_image_url ? (
                  <Image
                    src={blog.cover_image_url}
                    alt={blog.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 288px, 360px"
                  />
                ) : (
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ background: colors.ink.border }}
                  >
                    <span className="font-heading text-4xl">✍️</span>
                  </div>
                )}
                {blog.category && (
                  <span
                    className="absolute top-3 left-3 font-heading text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded"
                    style={{ background: colors.amber.brand, color: colors.ink.void }}
                  >
                    {blog.category}
                  </span>
                )}
              </div>

              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-display font-bold text-base text-text-primary leading-snug mb-2 group-hover:text-amber-brand transition-colors line-clamp-2">
                  {blog.title}
                </h3>
                {blog.seo_description && (
                  <p className="font-body text-sm text-text-secondary leading-relaxed line-clamp-2 flex-1">
                    {blog.seo_description}
                  </p>
                )}
                <p className="font-body text-xs text-text-muted mt-3">
                  {blog.published_at ? formatDate(blog.published_at) : ''}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 md:hidden text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-heading text-sm font-bold text-amber-brand"
          >
            View all posts <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
