'use client';

import { colors } from '@/lib/theme';

interface GooglePreviewProps {
  title: string;
  slug: string;
  bodyHtml: string;
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

export default function GooglePreview({ title, slug, bodyHtml }: GooglePreviewProps) {
  const previewTitle = title || 'Your post title will appear here';
  const previewSlug  = slug  || 'your-post-slug';
  const previewDesc  = stripHtml(bodyHtml).slice(0, 160) || 'Start writing your post — the first few lines will appear here as the Google search summary.';

  return (
    <div className="rounded-xl border p-5 space-y-3" style={{ background: colors.ink.raised, borderColor: colors.ink.border }}>
      <div>
        <h3 className="font-heading font-bold text-sm text-text-primary uppercase tracking-widest">Google Preview</h3>
        <p className="font-body text-xs text-text-muted mt-1">Updates live as you write. This is exactly what appears in search results.</p>
      </div>
      <div className="rounded-lg border p-4 space-y-0.5" style={{ background: colors.ink.void, borderColor: colors.ink.border }}>
        <p className="font-body text-base text-blue-400 line-clamp-1 leading-snug">{previewTitle}</p>
        <p className="font-body text-xs mt-0.5" style={{ color: colors.emerald.mid }}>hireandhire.in › blog › {previewSlug}</p>
        <p className="font-body text-sm text-text-secondary mt-1 line-clamp-2 leading-relaxed">{previewDesc}</p>
      </div>
    </div>
  );
}
