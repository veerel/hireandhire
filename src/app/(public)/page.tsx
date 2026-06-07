// app/page.tsx is the canonical homepage at "/".
// This file satisfies Next.js page.tsx convention for the (public) group
// but must never be prerendered or conflict with app/page.tsx.
export const dynamic = 'force-dynamic';
export default function Page() { return null; }
