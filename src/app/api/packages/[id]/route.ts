import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { query, queryOne } from '@/lib/db';

// GET /api/packages/[id] — public
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const [pkg, features] = await Promise.all([
    queryOne('SELECT * FROM packages WHERE id = ?', [id]),
    query('SELECT * FROM package_features WHERE package_id = ? ORDER BY sort_order', [id]),
  ]);
  if (!pkg) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ ...pkg, features });
}

// PUT /api/packages/[id] — admin only
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const body = await request.json();
  const { name, price_display, price_period, is_featured, is_visible, badge_text, cta_text, display_order, features } = body;

  const existing = await queryOne('SELECT id FROM packages WHERE id = ?', [id]);
  if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  await query(
    `UPDATE packages SET
      name          = COALESCE(?, name),
      price_display = COALESCE(?, price_display),
      price_period  = COALESCE(?, price_period),
      is_featured   = COALESCE(?, is_featured),
      is_visible    = COALESCE(?, is_visible),
      badge_text    = ?,
      cta_text      = COALESCE(?, cta_text),
      display_order = COALESCE(?, display_order),
      updated_at    = NOW()
     WHERE id = ?`,
    [name?.trim() || null, price_display?.trim() || null, price_period || null,
     is_featured != null ? (is_featured ? 1 : 0) : null,
     is_visible  != null ? (is_visible  ? 1 : 0) : null,
     badge_text ?? null, cta_text || null, display_order ?? null, id]
  );

  if (Array.isArray(features)) {
    await query('DELETE FROM package_features WHERE package_id = ?', [id]);
    for (let i = 0; i < features.length; i++) {
      await query(
        'INSERT INTO package_features (id, package_id, feature, sort_order) VALUES (?,?,?,?)',
        [crypto.randomUUID(), id, features[i], i]
      );
    }
  }

  return NextResponse.json({ success: true });
}

// DELETE /api/packages/[id] — admin only
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  await query('DELETE FROM packages WHERE id = ?', [id]);
  return NextResponse.json({ success: true });
}
