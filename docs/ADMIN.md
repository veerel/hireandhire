# HIRE n HIRE — Admin Dashboard Spec
> Reference when building any admin page, component, or module.

## Access
- URL: /admin/login → footer link only, NOT in main navbar
- Single admin user: admin@hireandhire.in
- Same dark design system as public site

## Sidebar Structure
```
[HnH Admin]
──────────────
● Dashboard
─── Manage ────
● Enquiries  [unread badge]
● Blogs
● Testimonials
● Packages
─── Account ───
● Settings
● Logout
```
- Background: ink.void
- Active: amber text + rgba(245,166,35,0.06) bg
- Unread badge: amber pill, fetched on load

---

## Dashboard Overview (/admin/dashboard)
4 stat cards:
- Total Enquiries + new unread (emerald delta)
- Blogs Published + drafts count
- Testimonials Live + hidden count
- Active Packages (blog + caas combined)

Below stats:
- Recent enquiries table (last 5) — Name, Service, Date, Status
- Blog count by category breakdown

---

## Enquiry Management (/admin/enquiries)
Table columns: Name · Email · Service · Date · Status badge
Status: `new` (amber) · `read` (emerald) · `replied` (navy) · `archived` (stone)
- Click row → Sheet/Dialog with full message
- Actions: Mark Read · Mark Replied · Archive
- Filter: All / New / Read / Replied
- Search by name or email
- Contact form submissions ONLY — no WhatsApp source

---

## Blog Management (/admin/blogs)
Table: Title · Category · Status · Published date · Edit/Delete
"New Blog" → full editor page with:

1. **Content area:** Tiptap editor (H2/H3, bold, italic, lists, links, images)
2. **Metadata:** Category select · Author name · Cover image upload
3. **SEO Panel (SeoPanel.tsx):**
   - SEO Title — char counter, red at 60+
   - Meta Description — red at 160+
   - Focus Keyword
   - URL Slug — auto from title, editable
   - OG Image upload
   - **Live SERP preview** — updates as user types
4. **Publish controls:** Draft / Published toggle + Publish button

Blog categories: `SEO` · `Strategy` · `Writing` · `Case Study` · `CaaS`

---

## Testimonial Management (/admin/testimonials)
Table: Name · Role · Company · Rating · Visible toggle · Order · Edit/Delete
Form fields: Name · Role · Company · Quote · Rating (1–5) · Avatar initials · Visible
- Manual sort order input
- Show/Hide toggle reflects on live site immediately

---

## Package Management (/admin/packages)
Table: Name · Type badge (blog/caas) · Price · Featured · Visible · Order · Edit/Delete
Admin manages ALL packages in one table — type column differentiates

Form fields:
- Type: blog / caas
- Name · Price display · Price period
- Word Range (caas only) · Price per word (caas only)
- Badge text · CTA text
- Featured toggle · Visible toggle · Display order
- Features: add/remove line items inline

Live card preview panel — updates as user types
`word_range` and `price_per_word` shown/used only when type='caas'

---

## Folder Structure (Admin)
```
src/
├── app/(admin)/
│   ├── login/page.tsx
│   ├── dashboard/page.tsx
│   ├── enquiries/page.tsx
│   ├── blogs/page.tsx
│   ├── testimonials/page.tsx
│   ├── packages/page.tsx
│   └── layout.tsx               ← sidebar layout
├── components/admin/
│   ├── AdminSidebar.tsx
│   ├── AdminLayout.tsx
│   ├── RichTextEditor.tsx        ← Tiptap wrapper
│   ├── SeoPanel.tsx              ← SEO fields + SERP preview
│   ├── DataTable.tsx             ← reusable table
│   └── ImageUpload.tsx
```

## Security
- JWT verified inside every admin route handler (not just middleware)
- DOMPurify all Tiptap HTML before save AND render
- noindex meta + X-Robots-Tag on all /admin/* responses
- Rate limit login: 5 attempts / 15 min / IP
