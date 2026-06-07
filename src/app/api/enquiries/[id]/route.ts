import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { query, queryOne } from '@/lib/db';

// PUT /api/enquiries/[id] — admin only, update status
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const { status } = await request.json();
  const validStatuses = ['new', 'read', 'replied', 'archived'];
  if (!validStatuses.includes(status))
    return NextResponse.json({ error: 'Invalid status' }, { status: 400 });

  const existing = await queryOne('SELECT id FROM enquiries WHERE id = ?', [id]);
  if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  await query('UPDATE enquiries SET status = ? WHERE id = ?', [status, id]);
  return NextResponse.json({ success: true });
}
