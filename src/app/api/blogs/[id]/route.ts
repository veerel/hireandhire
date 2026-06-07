import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { query, queryOne } from '@/lib/db';
import { slugify } from '@/lib/utils';
import { sanitizeHtmlSync } from '@/lib/sanitize';

// GET /api/blogs/[id] — public (by slug) or admin (by UUID)
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const blog = await queryOne(
    'SELECT * FROM blogs WHERE id = ? OR slug = ?',
    [id, id]
  );
  if (!blog) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(blog);
}

// PUT /api/blogs/[id] — admin only
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const body = await request.json();
  const {
    title, category, body_html, cover_image_url, author_name,
    seo_title, seo_description, focus_keyword, og_image_url, status, slug: rawSlug,
  } = body;

  const existing = await queryOne<{ status: string }>('SELECT id, status FROM blogs WHERE id = ?', [id]);
  if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const safeHtml      = body_html ? sanitizeHtmlSync(body_html) : null;
  const slug          = rawSlug || (title ? slugify(title) : null);
  const setPublished  = status === 'published' && existing.status !== 'published'
    ? 'published_at = NOW(),'
    : '';

  await query(
    `UPDATE blogs SET
      title            = COALESCE(?, title),
      slug             = COALESCE(?, slug),
      cover_image_url  = ?,
      author_name      = COALESCE(?, author_name),
      category         = ?,
      body_html        = ?,
      seo_title        = ?,
      seo_description  = ?,
      focus_keyword    = ?,
      og_image_url     = ?,
      status           = COALESCE(?, status),
      ${setPublished}
      updated_at       = NOW()
     WHERE id = ?`,
    [title?.trim() || null, slug || null, cover_image_url ?? null,
     author_name || null, category ?? null, safeHtml,
     seo_title ?? null, seo_description ?? null, focus_keyword ?? null,
     og_image_url ?? null, status || null, id]
  );

  return NextResponse.json({ success: true });
}

// DELETE /api/blogs/[id] — admin only
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  await query('DELETE FROM blogs WHERE id = ?', [id]);
  return NextResponse.json({ success: true });
}
