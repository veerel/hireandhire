'use client';

import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { colors } from '@/lib/theme';

interface SeoPanelProps {
  seoTitle: string;
  seoDescription: string;
  focusKeyword: string;
  slug: string;
  onChange: (field: string, value: string) => void;
}

export default function SeoPanel({ seoTitle, seoDescription, focusKeyword, slug, onChange }: SeoPanelProps) {
  const titleLen = seoTitle.length;
  const descLen = seoDescription.length;

  return (
    <div className="space-y-5 rounded-xl border p-6" style={{ background: colors.ink.raised, borderColor: colors.ink.border }}>
      <h3 className="font-heading font-bold text-sm text-text-primary uppercase tracking-widest">SEO Settings</h3>

      {/* Live SERP preview */}
      <div className="rounded-lg border p-4" style={{ background: colors.ink.void, borderColor: colors.ink.border }}>
        <p className="font-body text-[10px] text-text-muted uppercase tracking-widest mb-2">SERP Preview</p>
        <p className="font-body text-base text-blue-400 hover:underline cursor-pointer line-clamp-1">
          {seoTitle || 'Page title will appear here'}
        </p>
        <p className="font-body text-xs text-emerald-brand mt-0.5">
          hireandhire.in › blog › {slug || 'your-post-slug'}
        </p>
        <p className="font-body text-sm text-text-secondary mt-1 line-clamp-2">
          {seoDescription || 'Meta description will appear here. Write 150–160 characters for best results.'}
        </p>
      </div>

      {/* Fields */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="font-heading text-xs uppercase tracking-widest text-text-muted">SEO Title</Label>
          <span className={cn('font-body text-[10px]', titleLen > 60 ? 'text-red-400' : 'text-text-muted')}>
            {titleLen}/60
          </span>
        </div>
        <Input
          value={seoTitle}
          onChange={(e) => onChange('seo_title', e.target.value)}
          placeholder="Post title for search engines"
          className="bg-ink-base border-ink-border text-text-primary focus-visible:ring-amber-brand h-10"
        />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="font-heading text-xs uppercase tracking-widest text-text-muted">Meta Description</Label>
          <span className={cn('font-body text-[10px]', descLen > 160 ? 'text-red-400' : descLen > 140 ? 'text-amber-brand' : 'text-text-muted')}>
            {descLen}/160
          </span>
        </div>
        <Textarea
          value={seoDescription}
          onChange={(e) => onChange('seo_description', e.target.value)}
          placeholder="Compelling description for search results (150–160 chars)"
          rows={3}
          className="bg-ink-base border-ink-border text-text-primary focus-visible:ring-amber-brand resize-none"
        />
      </div>

      <div className="space-y-1.5">
        <Label className="font-heading text-xs uppercase tracking-widest text-text-muted">Focus Keyword</Label>
        <Input
          value={focusKeyword}
          onChange={(e) => onChange('focus_keyword', e.target.value)}
          placeholder="Primary keyword this post targets"
          className="bg-ink-base border-ink-border text-text-primary focus-visible:ring-amber-brand h-10"
        />
      </div>

      <div className="space-y-1.5">
        <Label className="font-heading text-xs uppercase tracking-widest text-text-muted">URL Slug</Label>
        <Input
          value={slug}
          onChange={(e) => onChange('slug', e.target.value)}
          placeholder="post-url-slug"
          className="bg-ink-base border-ink-border text-text-primary focus-visible:ring-amber-brand h-10 font-body"
        />
        <p className="font-body text-[10px] text-text-muted">hireandhire.in/blog/{slug || '...'}</p>
      </div>
    </div>
  );
}
