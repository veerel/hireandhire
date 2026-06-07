// Copies the root-level page_client-reference-manifest.js into
// .next/server/app/(public)/ after a webpack build.
//
// Why: app/page.tsx and app/(public)/page.tsx both resolve to "/".
// Next.js webpack merges the duplicate and writes the manifest only at
// app/page_client-reference-manifest.js (the canonical, non-grouped path).
// Vercel's post-build step requires the manifest at EVERY page.js location,
// so it fails with ENOENT when it can't find the (public)/ copy.
// Copying it here satisfies Vercel without changing the routing behaviour.

const fs   = require('fs');
const path = require('path');

const src  = path.join(process.cwd(), '.next/server/app/page_client-reference-manifest.js');
const dest = path.join(process.cwd(), '.next/server/app/(public)/page_client-reference-manifest.js');

if (!fs.existsSync(src)) {
  console.warn('[postbuild] source manifest not found — skipping copy.');
  process.exit(0);
}

fs.copyFileSync(src, dest);
console.log('[postbuild] ✓ Copied page_client-reference-manifest.js → app/(public)/');
