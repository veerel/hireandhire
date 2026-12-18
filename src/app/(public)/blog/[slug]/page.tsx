import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { queryOne } from '@/lib/db';
import { formatDate } from '@/lib/utils';
import { buildBlogPostMetadata, buildBlogPostingSchema, buildBreadcrumbSchema, SITE_URL } from '@/lib/seo';
import { colors } from '@/lib/theme';
import type { DbBlog } from '@/types';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ slug: string }>;
}

async function getBlog(slug: string): Promise<DbBlog | null> {
  try {
    return await queryOne<DbBlog>(
      "SELECT * FROM blogs WHERE slug = ? AND status = 'published'",
      [slug]
    );
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlog(slug);
  if (!blog) return { title: 'Post Not Found' };
  return buildBlogPostMetadata(blog);
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const blog = await getBlog(slug);
  if (!blog) notFound();

  const postSchema = buildBlogPostingSchema(blog);
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: SITE_URL },
    { name: 'Blog', url: `${SITE_URL}/blog` },
    { name: blog.title, url: `${SITE_URL}/blog/${blog.slug}` },
  ]);

  return (
    <div className="min-h-screen bg-ink-void">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(postSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      {/* Hero */}
      <section className="pt-28 pb-0 bg-ink-deep border-b border-ink-border">
        <div className="max-w-[760px] mx-auto px-5 lg:px-12 pb-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 font-body text-xs text-text-muted mb-8">
            <Link href="/" className="hover:text-amber-brand transition-colors">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-amber-brand transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-text-secondary">{blog.category || 'Article'}</span>
          </nav>

          {blog.category && (
            <span className="inline-block font-heading text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded mb-4"
              style={{ background: colors.amber.brand, color: colors.ink.void }}>
              {blog.category}
            </span>
          )}

          <h1 className="font-display font-black text-text-primary leading-tight mb-5"
            style={{ fontSize: 'clamp(30px, 4vw, 48px)' }}>
            {blog.title}
          </h1>

          {blog.seo_description && (
            <p className="font-body text-lg text-text-secondary leading-relaxed mb-6">
              {blog.seo_description}
            </p>
          )}

          <div className="flex items-center gap-4 font-body text-sm text-text-muted">
            <span className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full flex items-center justify-center font-heading font-bold text-xs text-ink-void"
                style={{ background: colors.amber.brand }}>
                {(blog.author_name || 'H').slice(0, 2).toUpperCase()}
              </span>
              {blog.author_name || 'HIRE n HIRE'}
            </span>
            {blog.published_at && (
              <>
                <span>·</span>
                <time>{formatDate(blog.published_at)}</time>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Cover image */}
      {blog.cover_image_url && (
        <div className="relative h-72 md:h-[420px] w-full overflow-hidden">
          <Image
            src={blog.cover_image_url}
            alt={blog.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>
      )}

      {/* Body */}
      <div className="max-w-[760px] mx-auto px-5 lg:px-12 py-16">
        {blog.body_html ? (
          <div
            className="prose-blog"
            dangerouslySetInnerHTML={{ __html: blog.body_html }}
          />
        ) : (
          <p className="font-body text-text-secondary italic">No content available.</p>
        )}

        {/* Back link */}
        <div className="mt-16 pt-8 border-t border-ink-border">
          <Link href="/blog"
            className="font-heading text-sm font-bold text-amber-brand hover:text-amber-burn transition-colors">
            ← Back to Blog
          </Link>
        </div>
      </div>

      {/* Blog prose styles */}
      <style>{`
        .prose-blog h2 { font-family: var(--font-playfair, 'Playfair Display', serif); font-size: 1.75rem; font-weight: 900; color: var(--text-primary); margin: 2.5rem 0 1rem; line-height: 1.3; }
        .prose-blog h3 { font-family: var(--font-playfair, 'Playfair Display', serif); font-size: 1.35rem; font-weight: 700; color: var(--text-primary); margin: 2rem 0 0.75rem; }
        .prose-blog p { font-family: var(--font-dm-sans, 'DM Sans', sans-serif); font-size: 1.0625rem; color: var(--text-secondary); line-height: 1.85; margin-bottom: 1.25rem; }
        .prose-blog a { color: var(--amber-brand); text-decoration: underline; text-underline-offset: 3px; }
        .prose-blog a:hover { color: var(--amber-burn); }
        .prose-blog ul, .prose-blog ol { padding-left: 1.5rem; margin-bottom: 1.25rem; }
        .prose-blog li { font-family: var(--font-dm-sans, 'DM Sans', sans-serif); font-size: 1.0625rem; color: var(--text-secondary); line-height: 1.7; margin-bottom: 0.4rem; }
        .prose-blog blockquote { border-left: 3px solid var(--amber-brand); padding-left: 1.25rem; margin: 1.5rem 0; font-style: italic; color: var(--text-muted); }
        .prose-blog code { font-family: monospace; background: var(--ink-base); padding: 0.15em 0.4em; border-radius: 4px; font-size: 0.9em; color: var(--amber-deep); }
        .prose-blog pre { background: var(--ink-base); border-radius: 8px; padding: 1.25rem; overflow-x: auto; margin-bottom: 1.5rem; }
        .prose-blog pre code { background: none; padding: 0; color: var(--text-primary); }
        .prose-blog strong { color: var(--text-primary); font-weight: 700; }
        .prose-blog img { border-radius: 12px; max-width: 100%; height: auto; margin: 2rem auto; display: block; }
        .prose-blog hr { border-color: var(--ink-border); margin: 2.5rem 0; }
      `}</style>
    </div>
  );
}
