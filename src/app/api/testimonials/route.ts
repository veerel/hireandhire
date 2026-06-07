import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { query } from '@/lib/db';
import type { DbTestimonial } from '@/types';

// GET /api/testimonials — public, visible only, ordered
export async function GET() {
  const testimonials = await query<DbTestimonial>(
    'SELECT * FROM testimonials WHERE is_visible = 1 ORDER BY display_order ASC, created_at DESC'
  );
  return NextResponse.json({ testimonials });
}

// POST /api/testimonials — admin only
export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await request.json();
  const { author_name, author_role, author_company, quote, rating, avatar_initials, is_visible, display_order } = body;
  if (!author_name?.trim() || !quote?.trim())
    return NextResponse.json({ error: 'author_name and quote are required' }, { status: 400 });

  const id = crypto.randomUUID();
  await query(
    `INSERT INTO testimonials (id, author_name, author_role, author_company, quote, rating, avatar_initials, is_visible, display_order)
     VALUES (?,?,?,?,?,?,?,?,?)`,
    [id, author_name.trim(), author_role || null, author_company || null,
     quote.trim(), Math.min(5, Math.max(1, rating || 5)),
     avatar_initials || null, is_visible ? 1 : 0, display_order ?? 0]
  );
  return NextResponse.json({ id }, { status: 201 });
}
