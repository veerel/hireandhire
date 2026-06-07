import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { query, queryOne } from '@/lib/db';
import { slugify } from '@/lib/utils';
import { sanitizeHtmlSync } from '@/lib/sanitize';
import type { DbBlog } from '@/types';

// GET /api/blogs — public returns published; ?admin=1 returns all
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const isAdmin  = searchParams.get('admin') === '1';
  const category = searchParams.get('category');
  const page     = Math.max(1, parseInt(searchParams.get('page') || '1', 10));
  const limit    = Math.min(50, parseInt(searchParams.get('limit') || '9', 10));
  const offset   = (page - 1) * limit;

  if (isAdmin) {
    const session = await auth();
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const conditions: string[] = [];
  const params: unknown[]    = [];

  if (!isAdmin) {
    conditions.push('status = ?');
    params.push('published');
  }
  if (category) {
    conditions.push('category = ?');
    params.push(category);
  }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

  const [countResult, blogs] = await Promise.all([
    queryOne<{ count: string }>(
      `SELECT COUNT(*) as count FROM blogs ${where}`,
      params
    ),
    query<DbBlog>(
      `SELECT id, title, slug, cover_image_url, author_name, category, status, published_at, created_at, updated_at, seo_title, seo_description, focus_keyword
       FROM blogs ${where} ORDER BY COALESCE(published_at, created_at) DESC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    ),
  ]);

  return NextResponse.json({
    blogs,
    total: parseInt(countResult?.count || '0', 10),
    page,
    limit,
  });
}

// POST /api/blogs — admin only
export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await request.json();
  const {
    title, category, body_html, cover_image_url, author_name,
    seo_title, seo_description, focus_keyword, og_image_url, status,
  } = body;

  if (!title?.trim()) return NextResponse.json({ error: 'Title is required' }, { status: 400 });

  const id          = crypto.randomUUID();
  const slug        = slugify(title);
  const safeHtml    = body_html ? sanitizeHtmlSync(body_html) : null;
  const publishedAt = status === 'published' ? new Date() : null;

  const existing   = await queryOne('SELECT id FROM blogs WHERE slug = ?', [slug]);
  const finalSlug  = existing ? `${slug}-${Date.now()}` : slug;

  await query(
    `INSERT INTO blogs
      (id, title, slug, cover_image_url, author_name, category, body_html, seo_title, seo_description, focus_keyword, og_image_url, status, published_at)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)`,
    [id, title.trim(), finalSlug, cover_image_url || null, author_name || 'HIRE n HIRE',
     category || null, safeHtml, seo_title || null, seo_description || null,
     focus_keyword || null, og_image_url || null, status || 'draft', publishedAt]
  );

  return NextResponse.json({ id, slug: finalSlug }, { status: 201 });
}
