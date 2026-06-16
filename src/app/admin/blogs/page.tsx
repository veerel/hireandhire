'use client';

import { useEffect, useState, useCallback } from 'react';
import AdminLayoutComp from '@/components/admin/AdminLayout';
import RichTextEditor from '@/components/admin/RichTextEditor';
import GooglePreview from '@/components/admin/SeoPanel';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Switch } from '@/components/ui/switch';
import { Plus, Edit, Trash2, ArrowLeft, Loader2, ImagePlus, X } from 'lucide-react';
import Image from 'next/image';
import { formatDate, slugify } from '@/lib/utils';
import { colors } from '@/lib/theme';
import type { DbBlog } from '@/types';

const CATEGORIES = ['SEO', 'Strategy', 'Writing', 'Case Study', 'CaaS'];

type View = 'list' | 'edit';

interface BlogForm {
  id?: string; title: string; slug: string; category: string;
  body_html: string; cover_image_url: string; author_name: string;
  seo_title: string; seo_description: string; focus_keyword: string;
  og_image_url: string; status: 'draft' | 'published';
}

const EMPTY: BlogForm = {
  title: '', slug: '', category: '', body_html: '', cover_image_url: '',
  author_name: 'HIRE n HIRE', seo_title: '', seo_description: '',
  focus_keyword: '', og_image_url: '', status: 'draft',
};

export default function BlogsAdminPage() {
  const [view, setView] = useState<View>('list');
  const [blogs, setBlogs] = useState<DbBlog[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<BlogForm>(EMPTY);
  const [saving, setSaving]     = useState(false);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg]           = useState('');

  const loadBlogs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/blogs?admin=1&limit=50');
      const json = await res.json();
      setBlogs(json.blogs || []);
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { loadBlogs(); }, [loadBlogs]);

  function startNew() { setForm(EMPTY); setView('edit'); setMsg(''); }
  function startEdit(blog: DbBlog) {
    setForm({
      id: blog.id, title: blog.title, slug: blog.slug,
      category: blog.category || '', body_html: blog.body_html || '',
      cover_image_url: blog.cover_image_url || '', author_name: blog.author_name || 'HIRE n HIRE',
      seo_title: blog.seo_title || '', seo_description: blog.seo_description || '',
      focus_keyword: blog.focus_keyword || '', og_image_url: blog.og_image_url || '',
      status: (blog.status as 'draft' | 'published') || 'draft',
    });
    setView('edit'); setMsg('');
  }

  function stripHtml(html: string): string {
    return html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  }

  function updateField(key: string, value: string) {
    setForm((f) => {
      const next = { ...f, [key]: value };
      if (key === 'title' && !f.id) next.slug = slugify(value);
      return next;
    });
  }

  async function save() {
    setSaving(true); setMsg('');
    try {
      const payload = {
        ...form,
        seo_title: form.title,
        seo_description: stripHtml(form.body_html).slice(0, 160),
      };
      const method = form.id ? 'PUT' : 'POST';
      const url = form.id ? `/api/blogs/${form.id}` : '/api/blogs';
      const res = await fetch(url, {
        method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      });
      if (!res.ok) { const d = await res.json(); setMsg(d.error || 'Save failed.'); return; }
      setMsg('Saved!'); await loadBlogs();
      setTimeout(() => setView('list'), 800);
    } finally { setSaving(false); }
  }

  async function uploadImage(file: File) {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const text = await res.text();
      const data = text ? JSON.parse(text) : {};
      if (!res.ok) { setMsg(data.error || 'Upload failed.'); return; }
      updateField('cover_image_url', data.url);
    } catch {
      setMsg('Upload failed. Please try again.');
    } finally { setUploading(false); }
  }

  async function deleteBlog(id: string) {
    if (!confirm('Delete this blog post?')) return;
    await fetch(`/api/blogs/${id}`, { method: 'DELETE' });
    await loadBlogs();
  }

  if (view === 'edit') {
    return (
      <AdminLayoutComp>
        <div className="p-8 max-w-5xl">
          <button onClick={() => setView('list')} className="flex items-center gap-2 font-heading text-sm text-text-secondary hover:text-amber-brand mb-6">
            <ArrowLeft size={15} /> Back to posts
          </button>
          <h1 className="font-display font-black text-2xl text-text-primary mb-8">
            {form.id ? 'Edit Post' : 'New Post'}
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main editor */}
            <div className="lg:col-span-2 space-y-5">
              <div className="space-y-1.5">
                <Label className="font-heading text-xs uppercase tracking-widest text-text-muted">Title</Label>
                <Input value={form.title} onChange={(e) => updateField('title', e.target.value)}
                  placeholder="Post title…" className="bg-ink-raised border-ink-border text-text-primary focus-visible:ring-amber-brand h-11 font-display font-bold text-base" />
              </div>

              <div className="space-y-1.5">
                <Label className="font-heading text-xs uppercase tracking-widest text-text-muted">URL</Label>
                <div className="flex items-center h-10 rounded-md border overflow-hidden"
                  style={{ background: colors.ink.raised, borderColor: colors.ink.border }}>
                  <span className="px-3 font-body text-xs text-text-muted border-r shrink-0 h-full flex items-center"
                    style={{ borderColor: colors.ink.border }}>
                    hireandhire.in/blog/
                  </span>
                  <input
                    value={form.slug}
                    onChange={(e) => updateField('slug', e.target.value)}
                    placeholder="post-slug"
                    className="flex-1 px-3 bg-transparent font-body text-sm text-text-primary outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="font-heading text-xs uppercase tracking-widest text-text-muted">Category</Label>
                  <select value={form.category} onChange={(e) => updateField('category', e.target.value)}
                    className="w-full h-10 rounded-md px-3 font-body text-sm bg-ink-raised border border-ink-border text-text-primary focus:outline-none focus:ring-2 focus:ring-amber-brand">
                    <option value="">Select…</option>
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label className="font-heading text-xs uppercase tracking-widest text-text-muted">Author</Label>
                  <Input value={form.author_name} onChange={(e) => updateField('author_name', e.target.value)}
                    className="bg-ink-raised border-ink-border text-text-primary focus-visible:ring-amber-brand h-10" />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="font-heading text-xs uppercase tracking-widest text-text-muted">Cover Image</Label>
                {form.cover_image_url ? (
                  <div className="relative rounded-lg overflow-hidden border" style={{ borderColor: colors.ink.border }}>
                    <Image
                      src={form.cover_image_url} alt="Cover"
                      width={800} height={400}
                      className="w-full h-48 object-cover"
                    />
                    <button
                      onClick={() => updateField('cover_image_url', '')}
                      className="absolute top-2 right-2 rounded-full p-1 transition-colors"
                      style={{ background: colors.ink.void, color: colors.text.muted }}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <label
                    className="flex flex-col items-center justify-center gap-2 h-36 rounded-lg border-2 border-dashed cursor-pointer transition-colors hover:border-amber-brand"
                    style={{ borderColor: colors.border.dark, background: colors.ink.raised }}
                  >
                    {uploading ? (
                      <><Loader2 size={20} className="animate-spin text-text-muted" /><span className="font-body text-xs text-text-muted">Uploading…</span></>
                    ) : (
                      <><ImagePlus size={20} className="text-text-muted" /><span className="font-body text-xs text-text-muted">Click to upload cover image</span><span className="font-body text-[10px] text-text-muted opacity-60">JPEG, PNG, WebP — max 5 MB</span></>
                    )}
                    <input type="file" accept="image/*" className="hidden"
                      onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadImage(f); }} />
                  </label>
                )}
              </div>

              <div className="space-y-1.5">
                <Label className="font-heading text-xs uppercase tracking-widest text-text-muted">Content</Label>
                <RichTextEditor value={form.body_html} onChange={(html) => updateField('body_html', html)} />
              </div>
            </div>

            {/* Right sidebar */}
            <div className="space-y-5">
              {/* Publish controls */}
              <div className="rounded-xl border p-5 space-y-4" style={{ background: colors.ink.raised, borderColor: colors.ink.border }}>
                <h3 className="font-heading font-bold text-sm uppercase tracking-widest text-text-primary">Publish</h3>
                <div className="flex items-center justify-between">
                  <Label className="font-body text-sm text-text-secondary">Published</Label>
                  <Switch
                    checked={form.status === 'published'}
                    onCheckedChange={(v) => updateField('status', v ? 'published' : 'draft')}
                  />
                </div>
                {msg && (
                  <p className={`font-body text-sm ${msg === 'Saved!' ? 'text-emerald-brand' : 'text-red-400'}`}>{msg}</p>
                )}
                <Button onClick={save} disabled={saving} className="w-full bg-amber-brand hover:bg-amber-burn text-ink-void font-heading font-bold">
                  {saving ? <><Loader2 size={14} className="mr-2 animate-spin" />Saving…</> : 'Save Post'}
                </Button>
              </div>

              <GooglePreview
                title={form.title}
                slug={form.slug}
                bodyHtml={form.body_html}
              />
            </div>
          </div>
        </div>
      </AdminLayoutComp>
    );
  }

  return (
    <AdminLayoutComp>
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display font-black text-2xl text-text-primary">Blog Posts</h1>
            <p className="font-body text-sm text-text-muted mt-1">{blogs.length} total posts</p>
          </div>
          <Button onClick={startNew} className="bg-amber-brand hover:bg-amber-burn text-ink-void font-heading font-bold">
            <Plus size={15} className="mr-1.5" /> New Post
          </Button>
        </div>

        {loading ? (
          <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-14" style={{ background: colors.ink.raised }} />)}</div>
        ) : blogs.length === 0 ? (
          <div className="text-center py-16">
            <p className="font-body text-text-secondary mb-4">No blog posts yet.</p>
            <Button onClick={startNew} className="bg-amber-brand hover:bg-amber-burn text-ink-void font-heading font-bold">
              Create your first post
            </Button>
          </div>
        ) : (
          <div className="rounded-xl border overflow-hidden" style={{ borderColor: colors.ink.border }}>
            <table className="w-full">
              <thead style={{ background: colors.ink.raised }}>
                <tr>
                  {['Title', 'Category', 'Status', 'Date', ''].map((h) => (
                    <th key={h} className="px-4 py-3 text-left font-heading text-[10px] font-bold uppercase tracking-widest text-text-muted">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {blogs.map((b) => (
                  <tr key={b.id} className="border-t" style={{ borderColor: colors.ink.border }}>
                    <td className="px-4 py-3 font-body text-sm text-text-primary max-w-xs truncate">{b.title}</td>
                    <td className="px-4 py-3 font-body text-sm text-text-secondary">{b.category || '—'}</td>
                    <td className="px-4 py-3">
                      <span className="font-heading text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded"
                        style={{ background: b.status === 'published' ? `${colors.emerald.brand}22` : `${colors.text.muted}22`,
                          color: b.status === 'published' ? colors.emerald.brand : colors.text.muted }}>
                        {b.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-body text-xs text-text-muted">
                      {b.published_at ? formatDate(b.published_at) : '—'}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <button onClick={() => startEdit(b)} className="text-text-muted hover:text-amber-brand"><Edit size={14} /></button>
                        <button onClick={() => deleteBlog(b.id)} className="text-text-muted hover:text-red-400"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayoutComp>
  );
}
