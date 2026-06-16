// node scripts/reseed-testimonials.js
// Clears existing testimonials and inserts the 13 real client testimonials.

const { Client } = require('pg');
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
    const k = t.slice(0, eq).trim();
    const v = t.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    if (!process.env[k]) process.env[k] = v;
  }
}
loadEnv();

const DB = process.env.DATABASE_URL;
if (!DB) { console.error('DATABASE_URL not set'); process.exit(1); }

const TESTIMONIALS = [
  {
    name: 'Nidhi Shetty', initials: 'NS', role: 'Director', company: 'Safety & Industrial Solutions',
    quote: 'Nithish has been a trusted content partner for the past three years, consistently delivering high-quality content with creativity and professionalism. His reliability, adaptability, and commitment to excellence make him highly recommended for any content writing role.',
    rating: 5, order: 1,
  },
  {
    name: 'Vaibhaw Tiwari', initials: 'VT', role: 'Founder', company: 'Sports Media & Cricket Publishing',
    quote: "I've known Nitish since he was 17, and it's been remarkable to see his journey from a passionate young writer to building Hire & Hire. The team consistently delivers well-researched, high-quality content that resonates with audiences and supports real business growth.",
    rating: 5, order: 2,
  },
  {
    name: 'Jayshree', initials: 'JA', role: 'SEO Consultant', company: 'Independent',
    quote: 'Hire & Hire consistently delivers high-quality SEO content that is well-researched, search-focused, and built for organic growth. Their professionalism and reliability make them a trusted content partner.',
    rating: 5, order: 3,
  },
  {
    name: 'Joshua', initials: 'JO', role: 'Founder', company: 'Cold Email Lead Generation Agency',
    quote: 'Hire & Hire understands business goals beyond content creation. Their ability to create strategic content for lead generation and SaaS makes them a valuable extension of any growth-focused team.',
    rating: 5, order: 4,
  },
  {
    name: 'Madhusheel Arora', initials: 'MA', role: 'Associate Content Director', company: 'Presentation & Content Solutions',
    quote: 'Having worked with Nitish as a freelancer, I was impressed by his ability to quickly adapt to different content requirements and deliver polished work with minimal guidance. His reliability, strong writing skills, and ownership mindset make him someone I would gladly work with again.',
    rating: 5, order: 5,
  },
  {
    name: 'Anand S.P', initials: 'AS', role: 'Founder', company: 'Web Design & Development',
    quote: 'Hire & Hire delivered high-quality SEO content that strengthened our on-page blog strategy and contributed to improved organic visibility. Their content is well-researched, search-focused, and consistently aligned with business goals.',
    rating: 5, order: 6,
  },
  {
    name: 'Gowtham K', initials: 'GK', role: 'SEO Specialist', company: 'Digital Marketing',
    quote: 'Hire & Hire has been instrumental in strengthening our content strategy through white-label content solutions backed by SEO, AEO, and GEO expertise. Their content consistently ranks across search and AI platforms, delivering measurable improvements in visibility, traffic, and overall content performance.',
    rating: 5, order: 7,
  },
  {
    name: 'S. Santosh Kumar', initials: 'SK', role: 'Founder', company: 'Business Consulting',
    quote: 'Hire & Hire played a key role in strengthening our content strategy through high-quality blogs and consistent content support. Their work helped improve organic visibility, enhance client retention, and establish stronger topical authority in our niche.',
    rating: 5, order: 8,
  },
  {
    name: 'Shubra', initials: 'SH', role: 'Content Lead', company: 'Media Industry',
    quote: 'Hire & Hire makes content creation effortless. Their scripts are engaging, audience-focused, and consistently deliver the right message with impact.',
    rating: 5, order: 9,
  },
  {
    name: 'Sudheesh Avikkal', initials: 'SA', role: 'Sports Entrepreneur', company: 'Sports Industry',
    quote: 'Nitish first reached out to me at 17 with a professionalism that immediately stood out. Since then, Hire & Hire has been a trusted partner for content needs, consistently delivering quality work with reliability and speed.',
    rating: 5, order: 10,
  },
  {
    name: 'Arul Parthiban V', initials: 'AP', role: 'Head of Performance', company: 'Digital Marketing & Ecommerce',
    quote: 'Hire & Hire delivered over 50 high-quality blog articles that significantly strengthened our content presence. Their consistent output contributed to increased website traffic, and their team has been reliable, responsive, and easy to work with throughout.',
    rating: 5, order: 11,
  },
  {
    name: 'Tamilmudi Sivaraman', initials: 'TS', role: 'Founder', company: 'Business Consulting',
    quote: 'Hire & Hire has been a dependable partner for our content requirements, from corporate drafts and SOPs to brochures and business documentation. Their professionalism, attention to detail, and ability to communicate complex ideas clearly have consistently added value to our organization.',
    rating: 5, order: 12,
  },
  {
    name: 'Mangaleshwaran', initials: 'MN', role: 'Founder', company: 'Web Design & Development',
    quote: 'Hire & Hire has been a game-changer for our website content. Clients are super satisfied with our content. Homepages, service pages, about us sections, or supporting website content, they consistently deliver SEO-focused copy, making it easier to rank and convert visitors.',
    rating: 5, order: 13,
  },
];

async function run() {
  const client = new Client({ connectionString: DB });
  await client.connect();

  await client.query('DELETE FROM testimonials');
  console.log('✓ Cleared existing testimonials');

  for (const t of TESTIMONIALS) {
    await client.query(
      `INSERT INTO testimonials
        (id, author_name, author_role, author_company, quote, rating, avatar_initials, is_visible, display_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,true,$8)`,
      [crypto.randomUUID(), t.name, t.role, t.company, t.quote, t.rating, t.initials, t.order]
    );
    console.log(`✓ ${t.name}`);
  }

  console.log(`\n✓ Done — ${TESTIMONIALS.length} testimonials inserted.`);
  await client.end();
}

run().catch(e => { console.error('Failed:', e.message); process.exit(1); });
