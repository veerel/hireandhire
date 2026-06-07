import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { query, queryOne } from '@/lib/db';

// PUT /api/testimonials/[id] — admin only
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const body = await request.json();
  const { author_name, author_role, author_company, quote, rating, avatar_initials, is_visible, display_order } = body;

  const existing = await queryOne('SELECT id FROM testimonials WHERE id = ?', [id]);
  if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  await query(
    `UPDATE testimonials SET
      author_name     = COALESCE(?, author_name),
      author_role     = ?,
      author_company  = ?,
      quote           = COALESCE(?, quote),
      rating          = COALESCE(?, rating),
      avatar_initials = ?,
      is_visible      = COALESCE(?, is_visible),
      display_order   = COALESCE(?, display_order)
     WHERE id = ?`,
    [author_name?.trim() || null, author_role ?? null, author_company ?? null,
     quote?.trim() || null, rating ? Math.min(5, Math.max(1, rating)) : null,
     avatar_initials ?? null,
     is_visible != null ? (is_visible ? 1 : 0) : null,
     display_order ?? null, id]
  );
  return NextResponse.json({ success: true });
}

// DELETE /api/testimonials/[id] — admin only
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  await query('DELETE FROM testimonials WHERE id = ?', [id]);
  return NextResponse.json({ success: true });
}
