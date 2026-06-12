import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { query } from '@/lib/db';
import type { DbPackage, DbPackageFeature } from '@/types';

// GET /api/packages — public, visible packages with features; ?type=blog|caas
export async function GET(request: NextRequest) {
  const type = new URL(request.url).searchParams.get('type');
  const where = type ? 'WHERE is_visible = 1 AND type = ?' : 'WHERE is_visible = 1';
  const params = type ? [type] : [];

  const [packages, features] = await Promise.all([
    query<DbPackage>(`SELECT * FROM packages ${where} ORDER BY display_order ASC`, params),
    query<DbPackageFeature>('SELECT * FROM package_features ORDER BY sort_order ASC'),
  ]);

  const packagesWithFeatures = packages.map((pkg) => ({
    ...pkg,
    features: features.filter((f) => f.package_id === pkg.id).map((f) => f.feature),
  }));

  return NextResponse.json({ packages: packagesWithFeatures });
}

// POST /api/packages — admin only
export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await request.json();
  const { name, type, price_display, price_period, is_featured, is_visible, badge_text, cta_text, display_order, features } = body;
  if (!name?.trim() || !price_display?.trim())
    return NextResponse.json({ error: 'name and price_display are required' }, { status: 400 });

  const id = crypto.randomUUID();
  await query(
    `INSERT INTO packages (id, name, type, price_display, price_period, is_featured, is_visible, badge_text, cta_text, display_order)
     VALUES (?,?,?,?,?,?,?,?,?,?)`,
    [id, name.trim(), type || 'blog', price_display.trim(), price_period || 'per month',
     is_featured ? 1 : 0, is_visible !== false ? 1 : 0,
     badge_text || null, cta_text || 'Get Started', display_order ?? 0]
  );

  if (Array.isArray(features) && features.length > 0) {
    for (let i = 0; i < features.length; i++) {
      await query(
        'INSERT INTO package_features (id, package_id, feature, sort_order) VALUES (?,?,?,?)',
        [crypto.randomUUID(), id, features[i], i]
      );
    }
  }

  return NextResponse.json({ id }, { status: 201 });
}
