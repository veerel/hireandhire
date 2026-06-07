'use client';
// app/page.tsx is the canonical homepage at "/".
// This file is required by Next.js routing convention for the (public) group
// but must never be prerendered or served — app/page.tsx takes precedence.
// 'use client' ensures webpack generates page_client-reference-manifest.js
// which Vercel's post-build step requires for every page file.
export const dynamic = 'force-dynamic';
export default function Page() { return null; }
