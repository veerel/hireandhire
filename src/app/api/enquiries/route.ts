import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { query } from '@/lib/db';
import type { DbEnquiry } from '@/types';

// GET /api/enquiries — admin only
export async function GET(request: NextRequest) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const search = searchParams.get('search');
  const page   = Math.max(1, parseInt(searchParams.get('page') || '1', 10));
  const limit  = Math.min(100, parseInt(searchParams.get('limit') || '20', 10));
  const offset = (page - 1) * limit;

  const conditions: string[] = [];
  const params: unknown[]    = [];

  if (status && status !== 'all') {
    conditions.push('status = ?');
    params.push(status);
  }
  if (search) {
    conditions.push('(name ILIKE ? OR email ILIKE ?)');
    params.push(`%${search}%`, `%${search}%`);
  }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

  const [total, enquiries, unreadResult] = await Promise.all([
    query<{ count: string }>(`SELECT COUNT(*) as count FROM enquiries ${where}`, params),
    query<DbEnquiry>(
      `SELECT * FROM enquiries ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    ),
    query<{ count: string }>("SELECT COUNT(*) as count FROM enquiries WHERE status = 'new'"),
  ]);

  return NextResponse.json({
    enquiries,
    total:  parseInt(total[0]?.count || '0', 10),
    unread: parseInt(unreadResult[0]?.count || '0', 10),
    page,
    limit,
  });
}

// POST /api/enquiries — public, contact form submission
export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, email, phone, service, message } = body;

  if (!name?.trim() || !email?.trim())
    return NextResponse.json({ error: 'Name and email are required' }, { status: 400 });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email))
    return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });

  const id = crypto.randomUUID();
  await query(
    'INSERT INTO enquiries (id, name, email, phone, service, message) VALUES (?,?,?,?,?,?)',
    [id, name.trim(), email.trim().toLowerCase(),
     phone?.trim() || null, service?.trim() || null, message?.trim() || null]
  );

  return NextResponse.json({ success: true, id }, { status: 201 });
}
