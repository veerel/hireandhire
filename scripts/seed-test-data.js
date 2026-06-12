// node scripts/seed-test-data.js
// Inserts realistic test data for all tables. Safe to re-run (skips existing rows).

const mysql  = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const fs     = require('fs');
const path   = require('path');

function loadEnv() {
  const envPath = path.resolve(__dirname, '../.env.local');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const eq = t.indexOf('=');
    if (eq === -1) continue;
    const k = t.slice(0, eq).trim(), v = t.slice(eq + 1).trim();
    if (!process.env[k]) process.env[k] = v;
  }
}
loadEnv();

const DB = process.env.DATABASE_URL;
if (!DB) { console.error('DATABASE_URL not set'); process.exit(1); }

const uid = () => crypto.randomUUID();

// ─── TEST DATA ────────────────────────────────────────────────────────────────

const TESTIMONIALS = [
  { name: 'Vikram Nair',     role: 'Head of Content',    company: 'TechNova SaaS',      quote: 'HIRE n HIRE doubled our organic traffic in 6 months. Every piece is researched, on-brand, and the SEO results are measurable. Best content investment we have made.', rating: 5, initials: 'VN', order: 1 },
  { name: 'Priya Shankar',   role: 'Founder',            company: 'Pixel Digital Agency',quote: 'We white-label their content for 8 of our clients. Quality never dips, deadlines are never missed. They are our invisible in-house content team.', rating: 5, initials: 'PS', order: 2 },
  { name: 'Rohit Mehta',     role: 'Marketing Manager',  company: 'ShopKart India',      quote: 'The CaaS retainer completely transformed how we publish. One brief a month and 20,000 words of quality content arrives like clockwork. Zero follow-up needed.', rating: 5, initials: 'RM', order: 3 },
  { name: 'Ananya Krishnan', role: 'SEO Lead',           company: 'FinEdge Advisory',    quote: 'Every article we brief them on ranks on page one within 90 days. They understand search intent at a level that goes beyond most specialist SEO agencies.', rating: 5, initials: 'AK', order: 4 },
  { name: 'Karthik Iyer',    role: 'Co-founder',         company: 'LegalFirst Platform',  quote: 'Complex legal content made genuinely readable without losing accuracy or compliance. That combination is incredibly rare — HIRE n HIRE delivers it consistently.', rating: 5, initials: 'KI', order: 5 },
  { name: 'Divya Rajan',     role: 'Content Strategist', company: 'MedWell Healthcare',   quote: 'Thorough, always on-brand, and never late. I treat the HIRE n HIRE team as a direct extension of my own department. They just get the brief right the first time.', rating: 5, initials: 'DR', order: 6 },
];

const BLOG_PACKAGES = [
  {
    name: 'Starter Spark', type: 'blog', price: '₹4,599', period: 'per month',
    featured: 0, badge: null, cta: 'Get Started', order: 1,
    features: ['4 SEO blogs/month', '1,500 words per blog', 'Keyword research included', '2 revision rounds', '7-day delivery SLA'],
  },
  {
    name: 'Growth Engine', type: 'blog', price: '₹7,499', period: 'per month',
    featured: 1, badge: 'Most Popular', cta: 'Start Growing', order: 2,
    features: ['6–8 SEO blogs/month', '2,000 words per blog', 'Full content strategy', 'Unlimited revisions', '5-day SLA', 'Dedicated writer'],
  },
  {
    name: 'Authority Builder', type: 'blog', price: '₹10,499', period: 'per month',
    featured: 0, badge: null, cta: 'Build Authority', order: 3,
    features: ['10–12 SEO blogs/month', '2,500 words per blog', 'Full content strategy', 'Unlimited revisions', '5-day SLA', 'Dedicated writer', 'Monthly SEO report'],
  },
];

const CAAS_PACKAGES = [
  {
    name: 'Starter Plus', type: 'caas', price: '₹13,499', period: 'per month',
    featured: 0, badge: null, cta: 'Get Started', order: 4,
    features: ['10,000–15,000 words/month', 'Up to 3 formats', 'Dedicated writer', 'Unlimited revisions', '7-day SLA', 'Monthly brief call'],
  },
  {
    name: 'Growth Deck', type: 'caas', price: '₹21,999', period: 'per month',
    featured: 1, badge: 'Most Popular', cta: 'Start Growing', order: 5,
    features: ['20,000–25,000 words/month', 'All formats', 'Dedicated senior writer', 'Unlimited revisions', '5-day SLA', 'Weekly strategy sync'],
  },
  {
    name: 'Authority Vault', type: 'caas', price: '₹27,999', period: 'per month',
    featured: 0, badge: null, cta: 'Talk to Us', order: 6,
    features: ['Scalable word volume', 'All formats + white-label', 'Dedicated team (2 writers)', 'Unlimited revisions', '48hr priority SLA', 'Monthly strategy call + report'],
  },
];

const BLOGS = [
  {
    title: 'How to Write SEO Blog Posts That Actually Rank in 2025',
    category: 'SEO',
    seo_title: 'How to Write SEO Blog Posts That Rank in 2025 | HIRE n HIRE',
    seo_desc: 'A step-by-step guide to writing SEO blog posts that rank on page one — keyword research, SERP intent, structure, and on-page optimisation explained.',
    keyword: 'how to write SEO blog posts',
    body: `<h2>Why Most Blog Posts Never Rank</h2>
<p>The internet is full of blog posts written to fill a content calendar rather than answer a real search query. If your blog is not growing your organic traffic, this is almost certainly why.</p>
<p>Ranking on Google in 2025 is not about keyword density or word count — it is about matching the exact intent behind a search query, building topical authority, and earning clicks with a compelling title.</p>
<h2>Step 1: Start With the Right Keyword</h2>
<p>Before you write a word, you need to know what your audience is actually searching for. Use a tool like Ahrefs, SEMrush, or even Google Search Console to find keywords with real search volume and manageable competition.</p>
<p>Look for keywords with clear commercial or informational intent. Informational keywords (<em>"how to write SEO blogs"</em>) are ideal for top-of-funnel content. Commercial keywords (<em>"best SEO content writing service India"</em>) work better for bottom-of-funnel pages.</p>
<h2>Step 2: Analyse the SERP Before You Outline</h2>
<p>Search your target keyword in an incognito window and study the top 5 results. Ask: what format are they using? What subheadings do they share? What angle do they take?</p>
<p>This is called SERP intent analysis, and it is the single most important step most writers skip. Google has already shown you what it wants to rank — your job is to do it better.</p>
<h2>Step 3: Build a Structured Outline</h2>
<p>A well-structured blog post has one clear H1 (your target keyword or a close variant), logical H2 sections that match SERP patterns, and H3 subsections for depth. Write the outline before you write the body.</p>
<h2>Step 4: Write for the Reader, Optimise for the Engine</h2>
<p>Great SEO content does not sound like SEO content. Write naturally, answer the question thoroughly, and place your focus keyword in the introduction, at least one H2, and the conclusion. Do not stuff it.</p>
<h2>Step 5: Add Meta Copy That Earns Clicks</h2>
<p>Your meta title and description are your ad in the search results. Write a title under 60 characters that includes your keyword and a clear value promise. Write a description under 155 characters that gives the reader a reason to click.</p>
<h2>The Bottom Line</h2>
<p>SEO blog writing is a skill that compounds. One well-optimised post earns traffic for years. Get the fundamentals right — keyword research, SERP intent, structure, and clean on-page optimisation — and the rankings will follow.</p>`,
  },
  {
    title: 'Content as a Service (CaaS): The Complete Guide for Agencies and Brands',
    category: 'CaaS',
    seo_title: 'What Is Content as a Service (CaaS)? Complete Guide | HIRE n HIRE',
    seo_desc: 'Everything you need to know about Content as a Service — how it works, who it\'s for, how it differs from per-article pricing, and how to choose the right retainer.',
    keyword: 'content as a service CaaS',
    body: `<h2>What Is Content as a Service?</h2>
<p>Content as a Service (CaaS) is a subscription-based content model where a brand or agency pays a fixed monthly retainer in exchange for a guaranteed volume of content — across any formats they need.</p>
<p>Unlike ordering individual pieces of content, CaaS gives you a dedicated writer, a predictable word count, and a single monthly brief. The writing team handles research, writing, editing, and SEO. You review, approve, and publish.</p>
<h2>How CaaS Differs From Per-Article Pricing</h2>
<p>Per-article pricing is transactional — you brief a piece, it gets written, you pay. CaaS is a partnership. Your writer learns your brand over time, quality compounds, and your cost per word drops as volume increases.</p>
<p>For teams publishing more than four pieces of content per month, CaaS almost always works out cheaper and faster than ordering individually.</p>
<h2>Who Is CaaS Built For?</h2>
<p>CaaS works best for businesses and agencies that publish content regularly and predictably. Marketing agencies white-labelling content for clients, SaaS companies building topical authority, and corporates maintaining a consistent editorial calendar are the most common CaaS customers.</p>
<h2>What Does a CaaS Retainer Include?</h2>
<p>A well-structured CaaS retainer includes a guaranteed monthly word count, support for multiple content formats (blogs, web copy, email sequences, LinkedIn posts), a dedicated writer or writing team, unlimited revisions, and a monthly strategy call to plan upcoming content.</p>
<h2>How to Choose the Right CaaS Plan</h2>
<p>Start by calculating your current monthly content volume. If you are publishing fewer than 10,000 words per month, a Starter Plus plan is likely sufficient. If you are an agency managing multiple clients or a brand publishing daily, a Growth Deck or Authority Vault plan will serve you better.</p>
<p>The key question is not how much content you publish today — it is how much you want to publish six months from now.</p>`,
  },
  {
    title: 'Web Copy vs. Content Writing: What\'s the Difference and Why It Matters',
    category: 'Writing',
    seo_title: 'Web Copy vs Content Writing: What\'s the Difference? | HIRE n HIRE',
    seo_desc: 'Web copy and content writing are not the same thing. Understanding the difference helps you brief better, hire smarter, and get results from both.',
    keyword: 'web copy vs content writing',
    body: `<h2>Two Disciplines, One Confusion</h2>
<p>Most people use "web copy" and "content writing" interchangeably. Most marketers know they are different but struggle to explain exactly how. The distinction matters, because the skills, goals, and measurement criteria are entirely separate.</p>
<h2>What Is Web Copy?</h2>
<p>Web copy is persuasive writing designed to move a visitor toward a specific action — a purchase, a sign-up, a contact form submission. Think homepage headlines, service page descriptions, landing page body copy, and calls to action.</p>
<p>Good web copy is concise, clear, and structured around conversion psychology. It speaks directly to a specific audience, addresses their objections, and gives them a compelling reason to act now.</p>
<h2>What Is Content Writing?</h2>
<p>Content writing is informational or educational writing designed to attract, engage, and build trust with an audience over time. Blog posts, guides, white papers, case studies, and email newsletters are all content writing.</p>
<p>Good content writing ranks in search engines, builds topical authority, and moves readers through the consideration phase of the buying journey. It is measured in organic traffic, time on page, and long-term brand equity — not immediate conversions.</p>
<h2>Why Mixing Them Up Is Expensive</h2>
<p>If you hire a content writer to write your homepage, you will get readable but passive copy that does not convert. If you hire a web copywriter to write your blog, you will get punchy but shallow articles that do not rank.</p>
<p>The skills are different. Content writers are trained in research, SEO structure, and long-form narrative. Copywriters are trained in persuasion frameworks, buyer psychology, and brevity.</p>
<h2>Do You Need Both?</h2>
<p>Almost certainly yes. A complete content strategy requires SEO blog content to drive organic traffic and strong web copy to convert that traffic into customers. At HIRE n HIRE, we handle both — with writers specialised in each discipline, not generalists doing everything at half the quality.</p>`,
  },
];

const ENQUIRIES = [
  {
    name: 'Arjun Sharma',
    email: 'arjun@techwave.in',
    phone: '+91 98450 12345',
    service: 'Blog Writing',
    message: "Hi, we're a 50-person B2B SaaS company based in Bangalore. We currently publish 2 blogs a month and want to scale to 8–10 per month with consistent SEO quality. We're interested in the Growth Engine plan. What's the typical turnaround for a 2,000-word article and do you handle keyword research entirely on your end?",
    status: 'new',
  },
  {
    name: 'Meera Pillai',
    email: 'meera@pixelagency.co',
    phone: '+91 97890 54321',
    service: 'CaaS Retainer',
    message: "We're a digital marketing agency managing content for 6 clients across SaaS, e-commerce, and healthcare. We're looking for a reliable white-label CaaS partner so we can scale output without hiring full-time writers. Can you walk us through the Authority Vault plan and whether white-label delivery is fully seamless — no HIRE n HIRE branding on any deliverables?",
    status: 'new',
  },
];

// ─── SEED FUNCTION ────────────────────────────────────────────────────────────

async function seed() {
  const conn = await mysql.createConnection(DB);
  let inserted = 0;

  // Testimonials
  for (const t of TESTIMONIALS) {
    const [ex] = await conn.execute('SELECT id FROM testimonials WHERE author_name = ? AND author_company = ?', [t.name, t.company]);
    if (ex.length > 0) { console.log(`  skip testimonial: ${t.name}`); continue; }
    await conn.execute(
      'INSERT INTO testimonials (id, author_name, author_role, author_company, quote, rating, avatar_initials, is_visible, display_order) VALUES (?,?,?,?,?,?,?,1,?)',
      [uid(), t.name, t.role, t.company, t.quote, t.rating, t.initials, t.order]
    );
    console.log(`✓ testimonial: ${t.name}`); inserted++;
  }

  // Packages
  for (const pkg of [...BLOG_PACKAGES, ...CAAS_PACKAGES]) {
    const [ex] = await conn.execute('SELECT id FROM packages WHERE name = ? AND type = ?', [pkg.name, pkg.type]);
    if (ex.length > 0) { console.log(`  skip package: ${pkg.name}`); continue; }
    const pkgId = uid();
    await conn.execute(
      'INSERT INTO packages (id, name, type, price_display, price_period, is_featured, is_visible, badge_text, cta_text, display_order) VALUES (?,?,?,?,?,?,1,?,?,?)',
      [pkgId, pkg.name, pkg.type, pkg.price, pkg.period, pkg.featured, pkg.badge, pkg.cta, pkg.order]
    );
    for (let i = 0; i < pkg.features.length; i++) {
      await conn.execute(
        'INSERT INTO package_features (id, package_id, feature, sort_order) VALUES (?,?,?,?)',
        [uid(), pkgId, pkg.features[i], i]
      );
    }
    console.log(`✓ package: ${pkg.name} (${pkg.type})`); inserted++;
  }

  // Blogs
  for (const b of BLOGS) {
    const slug = b.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const [ex] = await conn.execute('SELECT id FROM blogs WHERE slug = ?', [slug]);
    if (ex.length > 0) { console.log(`  skip blog: ${b.title.slice(0, 40)}`); continue; }
    await conn.execute(
      `INSERT INTO blogs (id, title, slug, author_name, category, body_html, seo_title, seo_description, focus_keyword, status, published_at)
       VALUES (?,?,?,?,?,?,?,?,?,'published',NOW())`,
      [uid(), b.title, slug, 'HIRE n HIRE', b.category, b.body, b.seo_title, b.seo_desc, b.keyword]
    );
    console.log(`✓ blog: ${b.title.slice(0, 50)}`); inserted++;
  }

  // Enquiries
  for (const e of ENQUIRIES) {
    const [ex] = await conn.execute('SELECT id FROM enquiries WHERE email = ?', [e.email]);
    if (ex.length > 0) { console.log(`  skip enquiry: ${e.email}`); continue; }
    await conn.execute(
      'INSERT INTO enquiries (id, name, email, phone, service, message, status) VALUES (?,?,?,?,?,?,?)',
      [uid(), e.name, e.email, e.phone, e.service, e.message, e.status]
    );
    console.log(`✓ enquiry: ${e.name} (${e.email})`); inserted++;
  }

  console.log(`\n✓ Done — ${inserted} rows inserted.`);
  await conn.end();
}

seed().catch(e => { console.error('Seed failed:', e.message); process.exit(1); });
