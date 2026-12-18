import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import { colors } from '@/lib/theme';

interface ServiceData {
  name:        string;
  tagline:     string;
  description: string;
  included:    string[];
  forWho:      { title: string; desc: string }[];
  sampleOutput:string;
  metaTitle:   string;
  metaDesc:    string;
}

const SERVICES: Record<string, ServiceData> = {
  'blog-writing': {
    name:    'Blog Writing',
    tagline: 'SEO-optimised blog articles that rank and convert.',
    description:
      'Long-form blog content built on keyword research, SERP intent analysis, and clear editorial structure. Every article is formatted with H2/H3, internal links, and meta copy — ready to publish and rank.',
    included: [
      'Keyword research & SERP intent analysis',
      'Full 1,000–3,000+ word article',
      'H2/H3 editorial structure',
      'Meta title and meta description',
      'Internal link suggestions',
      'Cover image alt text',
    ],
    forWho: [
      { title: 'SaaS companies', desc: 'Build topical authority in your niche, drive organic sign-ups, and reduce customer acquisition cost through consistent SEO content.' },
      { title: 'E-commerce brands', desc: 'Product round-ups, buying guides, and comparison articles that capture purchase-intent traffic before competitors.' },
      { title: 'Agencies & web builders', desc: 'White-label blog content for your clients — delivered under your brand, invisible authorship.' },
      { title: 'Content-heavy companies', desc: 'Large enterprises that publish regularly need a reliable partner who can maintain voice, quality, and cadence at scale.' },
      { title: 'Growing businesses', desc: 'Startups scaling from seed to series need content that builds authority fast — before the competition locks up the rankings.' },
      { title: 'B2B & D2C brands', desc: 'Whether you sell to buyers or consumers, a strategic blog funnel shortens the sales cycle and drives compounding organic growth.' },
      { title: 'Personal brands & founders', desc: 'Build your audience and professional credibility with well-researched, editorial-quality blog content that speaks in your voice.' },
    ],
    sampleOutput: 'A 2,000-word article on "Best CRM for Small Business India" — keyword-targeted, H2/H3 structured, with meta copy, 3 internal link suggestions, and FAQ schema.',
    metaTitle: 'SEO Blog Writing Service India | HIRE n HIRE',
    metaDesc:  'Professional SEO blog writing service from HIRE n HIRE. Keyword-researched, well-structured articles that rank and convert. Based in Chennai, India.',
  },
  'web-copywriting': {
    name:    'Web Copywriting',
    tagline: 'Website copy that converts visitors into customers.',
    description:
      'Homepage, service pages, about pages, and landing pages — written with conversion psychology, clear value propositions, and SEO fundamentals. We make sure every word earns its place.',
    included: [
      'Homepage copy',
      'Service / product page copy',
      'About page narrative',
      'Landing page copy (with CTA focus)',
      'Meta titles + descriptions per page',
      'H1/H2 tag copy',
    ],
    forWho: [
      { title: 'Startups launching a site', desc: 'First impressions matter. Get copy that communicates your value instantly and guides visitors toward conversion.' },
      { title: 'Established brands rebranding', desc: 'Refresh your messaging to match where you are today — sharper positioning, clearer differentiation.' },
      { title: 'Agencies handling web builds', desc: 'Hand us the sitemap and brand brief. We deliver copy for every page, ready to drop into your CMS.' },
      { title: 'Website refresh projects', desc: 'Outdated copy is costing you conversions. A focused refresh — same structure, sharper messaging — is often all you need.' },
      { title: 'SEO-focused websites', desc: 'Page copy written for both humans and search engines. H1, H2, meta tags, and keyword placement baked in from the start.' },
      { title: 'Brands undergoing rebranding', desc: 'A new name or look needs words that match. We translate your new positioning into copy that carries the brand forward.' },
    ],
    sampleOutput: 'Homepage copy for a B2B SaaS — hero section, 3-feature value block, social proof strip, FAQ, and a bottom CTA. Approximately 800 words, optimised for "project management software India".',
    metaTitle: 'Web Copywriting Service India | HIRE n HIRE',
    metaDesc:  'Conversion-focused website copywriting from HIRE n HIRE. Homepage, service pages, landing pages — written to rank and convert. Chennai, India.',
  },
  'white-papers': {
    name:    'White Papers',
    tagline: 'Long-form authority content that builds trust and generates leads.',
    description:
      'Research-backed white papers and industry reports that position your brand as a thought leader. We handle research, structure, writing, and formatting — delivering a publication-ready document.',
    included: [
      'Topic scoping and outline',
      '2,000–5,000+ word white paper',
      'Executive summary',
      'Data sourcing and citation',
      'Visual callout copy (stats, quotes)',
      'PDF-ready formatted export',
    ],
    forWho: [
      { title: 'B2B technology companies', desc: 'Use white papers as gated lead magnets, analyst briefs, or sales enablement assets to move prospects through the funnel.' },
      { title: 'Financial services firms', desc: 'Market outlooks, regulatory analyses, and investment theses — written for credibility and compliance.' },
      { title: 'Consulting firms', desc: 'Point-of-view documents that showcase methodology and attract the right clients.' },
      { title: 'Healthcare & pharma brands', desc: 'Clinical summaries, patient education reports, and industry analyses — written accurately and accessibly for diverse audiences.' },
      { title: 'Manufacturing & industrial companies', desc: 'Technical white papers that explain complex processes, standards compliance, or product innovation to procurement and engineering teams.' },
      { title: 'EdTech & higher education', desc: 'Research summaries, programme outcome reports, and thought-leadership papers that establish institutional authority and attract the right students.' },
    ],
    sampleOutput: 'A 3,500-word white paper: "The State of Content Marketing in India 2024" — executive summary, 4 research sections, data visualisation callouts, and a conclusion with key takeaways.',
    metaTitle: 'White Paper Writing Service India | HIRE n HIRE',
    metaDesc:  'Professional white paper writing from HIRE n HIRE. Research-backed, publication-ready documents for B2B brands. Chennai, India.',
  },
  'product-descriptions': {
    name:    'Product Descriptions',
    tagline: 'Concise, SEO-friendly product copy that sells.',
    description:
      'Short-form product copy that balances features, benefits, and search optimisation. Whether you need 50 SKUs or 5,000, we deliver consistent, conversion-ready descriptions at scale.',
    included: [
      '150–400 words per description',
      'Feature-to-benefit translation',
      'Focus keyword placement',
      'Tone-matched to your brand',
      'Bulk delivery in CSV or Google Sheets',
      'Meta description included',
    ],
    forWho: [
      { title: 'E-commerce retailers', desc: 'Stand out in search and on the shelf with copy that highlights what makes each product worth buying.' },
      { title: 'Manufacturers going DTC', desc: 'Translate technical specs into customer-facing benefits without losing accuracy or credibility.' },
      { title: 'Marketplaces and aggregators', desc: 'Maintain quality and consistency across thousands of SKUs — delivered in bulk on time.' },
      { title: 'D2C health & beauty brands', desc: 'Ingredient-led, benefit-forward product descriptions that speak to ingredient-conscious consumers without sounding clinical.' },
      { title: 'SaaS & software companies', desc: 'Feature descriptions, plan comparison copy, and in-app micro-copy that explains what your product does without losing the human tone.' },
      { title: 'Fashion & lifestyle brands', desc: 'Voice-consistent descriptions that match your brand aesthetic, drive search traffic, and get the product in the cart.' },
    ],
    sampleOutput: 'A 200-word product description for a wireless ergonomic keyboard — features translated to benefits, target keyword naturally placed, tone: professional-friendly.',
    metaTitle: 'Product Description Writing Service India | HIRE n HIRE',
    metaDesc:  'Bulk product description writing for e-commerce and retail. SEO-friendly, conversion-focused copy from HIRE n HIRE, Chennai.',
  },
  'seo-content': {
    name:    'SEO Content',
    tagline: 'Keyword-driven content engineered to rank on page one.',
    description:
      'Not just any content — SEO content built on comprehensive keyword research, search intent mapping, and topical authority strategy. Every piece is structured to earn rankings and hold them.',
    included: [
      'Full keyword research & gap analysis',
      'Search intent mapping per piece',
      'Topical cluster planning',
      'On-page SEO implementation',
      'Meta title + description',
      'Schema markup recommendations',
    ],
    forWho: [
      { title: 'SaaS & tech companies', desc: 'Build a compounding organic moat with clusters of SEO articles that target every stage of the buyer journey.' },
      { title: 'E-commerce brands', desc: 'Category pages, buying guides, and comparison content that intercepts purchase-intent queries before paid ads eat your margin.' },
      { title: 'B2B service companies', desc: 'Rank for problem-aware queries your buyers type into Google before they even know your name exists.' },
      { title: 'Local businesses', desc: 'Geo-targeted SEO content that puts you at the top of local search and drives qualified inbound enquiries.' },
      { title: 'SEO agencies scaling client output', desc: 'White-label SEO content delivery that matches your client\'s strategy and keeps reporting metrics clean.' },
      { title: 'Content-led startups', desc: 'Early-stage companies that want organic as a core growth channel — we help you build the foundation that compounds for years.' },
    ],
    sampleOutput: 'A 2,500-word SEO article targeting "best CRM for consultants India" — keyword cluster mapped, SERP intent-matched, H2/H3 structured, internal links, FAQ schema, and meta copy included.',
    metaTitle: 'SEO Content Writing Service India | HIRE n HIRE',
    metaDesc:  'SEO content writing built on keyword research, SERP intent, and topical authority. Rankings that compound, not just traffic spikes. HIRE n HIRE, Chennai.',
  },
  'case-studies': {
    name:    'Case Studies',
    tagline: 'Proof-driven stories that turn clients into your best salespeople.',
    description:
      'A well-written case study is your most powerful sales asset. We interview your clients, extract the measurable results, and craft a compelling narrative that converts sceptical prospects.',
    included: [
      'Client interview framework',
      '800–1,500 word case study',
      'Problem → Solution → Results structure',
      'Quantified outcomes (stats, %)',
      'Quote extraction and formatting',
      'PDF-ready and web-ready versions',
    ],
    forWho: [
      { title: 'B2B SaaS companies', desc: 'Prove ROI before the sales call happens. Case studies placed in the right funnel stage shorten deal cycles dramatically.' },
      { title: 'Consulting & professional services', desc: 'Methodology is invisible until you show it working. Case studies make your process tangible and your results undeniable.' },
      { title: 'Marketing agencies', desc: 'Your portfolio speaks for itself — but only if it\'s written well. We turn client wins into compelling proof assets.' },
      { title: 'Manufacturing & industrial firms', desc: 'Complex procurement decisions need reassurance. A detailed case study shows exactly how you solved a problem like theirs.' },
      { title: 'EdTech & coaching businesses', desc: 'Student success stories and transformation narratives that convert leads who are on the fence.' },
      { title: 'Healthcare & wellness brands', desc: 'Outcome-led patient or client stories (compliant with guidelines) that build trust with new audiences.' },
    ],
    sampleOutput: 'A 1,200-word case study for a B2B SaaS: "How [Client] Reduced Churn by 38% Using Automated Onboarding Emails" — problem context, solution walkthrough, metrics, and client quote.',
    metaTitle: 'Case Study Writing Service India | HIRE n HIRE',
    metaDesc:  'Professional case study writing from HIRE n HIRE. Interview-based, metric-driven narratives that close deals. Chennai, India.',
  },
  'landing-pages': {
    name:    'Landing Pages',
    tagline: 'Persuasive, conversion-optimised copy for every campaign.',
    description:
      'Ad spend means nothing if your landing page copy doesn\'t convert. We write pages built around a single CTA — with persuasive structure, clear value propositions, and objection-busting copy.',
    included: [
      'Above-the-fold hero copy',
      'Value proposition and benefits section',
      'Social proof and trust signals copy',
      'FAQ and objection-handler copy',
      'Primary and secondary CTAs',
      'Meta title + description for SEO landing pages',
    ],
    forWho: [
      { title: 'Performance marketing teams', desc: 'Every campaign needs a page that converts. We write copy aligned to your ad creative, audience, and offer.' },
      { title: 'SaaS free trial and demo pages', desc: 'The gap between sign-up and no-show is almost always a copy problem. We close it.' },
      { title: 'Course and coaching creators', desc: 'Long-form sales pages, webinar registration pages, and enrolment pages that enrol — not just attract.' },
      { title: 'E-commerce flash sales', desc: 'Time-limited offers need urgency, clarity, and copy that makes the discount feel like a no-brainer decision.' },
      { title: 'Agencies managing paid campaigns', desc: 'Scale your landing page output without scaling your team. White-label copy, aligned to each campaign brief.' },
      { title: 'B2B lead generation', desc: 'Gated content, demo request, and contact pages — copy that makes surrendering an email address feel worth it.' },
    ],
    sampleOutput: 'A 700-word landing page for a HR SaaS free trial — headline + sub, 3-feature section, social proof strip, FAQ (4 objections), and two CTAs. Conversion-led structure with one clear goal.',
    metaTitle: 'Landing Page Copywriting Service India | HIRE n HIRE',
    metaDesc:  'High-converting landing page copy from HIRE n HIRE. CTA-focused, objection-busting pages for PPC, SaaS, and lead gen. Chennai, India.',
  },
  'thought-leadership': {
    name:    'Thought Leadership',
    tagline: 'Expert-level content that positions founders and brands as industry voices.',
    description:
      'Thought leadership is not opinion dressed as fact — it\'s evidence-backed, original perspective that earns respect. We ghostwrite bylined articles, LinkedIn essays, and executive content that builds authority.',
    included: [
      'Ghostwritten bylined articles (800–2,000 words)',
      'LinkedIn long-form posts and essays',
      'Opinion and perspective pieces',
      'Industry trend analysis',
      'Executive content strategy',
      'Publication-ready formatting',
    ],
    forWho: [
      { title: 'Founders and CEOs', desc: 'Your expertise is your brand\'s biggest differentiator. We translate your thinking into content that builds a real audience.' },
      { title: 'Consultants and advisors', desc: 'Public thinking builds pipelines. A well-placed article or consistent LinkedIn presence positions you before prospects even ask for a proposal.' },
      { title: 'VCs and fund managers', desc: 'Portfolio insight, market thesis pieces, and sector analysis that attract founders, LPs, and press attention.' },
      { title: 'Corporate leadership teams', desc: 'Internal champions who need external visibility. We handle the writing; they own the voice and the credentials.' },
      { title: 'B2B brands building content authority', desc: 'Category-defining companies need editorial-quality content that shifts how an industry thinks — not just ranks on Google.' },
      { title: 'Authors and keynote speakers', desc: 'Pre-launch book content, article tie-ins, and LinkedIn campaigns that prime the audience before the big release.' },
    ],
    sampleOutput: 'An 1,100-word LinkedIn essay for a fintech founder: "Why most VC decks get product-market fit completely wrong" — contrarian take, evidence-backed, first-person voice, structured for reading time and shares.',
    metaTitle: 'Thought Leadership Content Writing India | HIRE n HIRE',
    metaDesc:  'Ghostwritten thought leadership, bylined articles, and LinkedIn content from HIRE n HIRE. Build authority, not just awareness. Chennai, India.',
  },
  'content-subscription': {
    name:    'Content Subscription',
    tagline: 'Pay per word. No retainer. Flexible volume with 3-stage quality review.',
    description:
      'All the quality of HIRE n HIRE without a monthly commitment. Order the words you need, when you need them. Every piece goes through our 3-stage review — write, edit, and SEO-check — before delivery.',
    included: [
      'Flexible word volume (no minimum)',
      'Any content format supported',
      '3-stage quality review (Write → Edit → SEO)',
      'Transparent per-word pricing',
      'Turnaround matched to order volume',
      'No lock-in, no contracts',
    ],
    forWho: [
      { title: 'Businesses testing content', desc: 'Not ready to commit to a monthly retainer? Start pay-per-word, see the quality, then decide on volume.' },
      { title: 'Project-based teams', desc: 'Website launch, product refresh, or one-off campaign — order exactly what you need and stop when the project ends.' },
      { title: 'Agencies with variable client loads', desc: 'Some months need 50,000 words; some need 5,000. Pay-per-word scales with your client roster without fixed overhead.' },
      { title: 'Startups with tight budgets', desc: 'No padded retainers, no unused quota. Every rupee goes directly toward words on a page.' },
      { title: 'Individual entrepreneurs', desc: 'One article, a series of emails, or a full website rewrite — order in the volume that matches your stage.' },
      { title: 'Overflow work for in-house teams', desc: 'Your writers are maxed out. We step in as overflow capacity — same quality, fully white-labelled, no onboarding friction.' },
    ],
    sampleOutput: 'A 10-article SEO blog pack (15,000 words total) ordered as a single pay-per-word project — each piece researched, written, edited, and SEO-checked. Delivered in 12 business days.',
    metaTitle: 'Pay Per Word Content Writing Service India | HIRE n HIRE',
    metaDesc:  'No retainer needed. Pay per word with HIRE n HIRE — flexible volume, 3-stage quality review, any content format. Chennai, India.',
  },
  'email-linkedin': {
    name:    'Email & LinkedIn Content',
    tagline: 'Sequences and posts that open conversations.',
    description:
      'Cold email sequences, nurture flows, and LinkedIn thought-leadership posts — written to start conversations, not spam folders. High open rates start with good writing.',
    included: [
      'Cold email sequences (3–7 step)',
      'Nurture email flows',
      'Subject line variants (A/B ready)',
      'LinkedIn post series',
      'LinkedIn profile optimisation copy',
      'Personal brand narrative',
    ],
    forWho: [
      { title: 'B2B sales teams', desc: 'Replace generic templates with sequences that sound human — higher reply rates, better conversations.' },
      { title: 'Founders building personal brands', desc: 'Consistent LinkedIn presence that builds authority without requiring you to write daily.' },
      { title: 'Agencies running outreach campaigns', desc: 'Scalable email copy for your campaigns — delivered fast, white-labelled if needed.' },
      { title: 'SaaS companies running nurture flows', desc: 'Onboarding sequences, feature announcements, and re-engagement emails that guide users through your product journey.' },
      { title: 'Recruiters & staffing firms', desc: 'Candidate outreach, employer brand posts, and nurture sequences that attract talent and build pipeline — without sounding robotic.' },
      { title: 'Consultants & service providers', desc: 'Authority-building LinkedIn content and targeted outreach that positions you as the expert before the first call is even scheduled.' },
    ],
    sampleOutput: 'A 5-email cold outreach sequence for a B2B SaaS targeting HR managers — subject line + 150-word body per email, progressive value build, final CTA to demo.',
    metaTitle: 'Email & LinkedIn Content Writing | HIRE n HIRE',
    metaDesc:  'Email sequences and LinkedIn content from HIRE n HIRE. Cold outreach, nurture flows, and personal brand posts that convert.',
  },
};

export async function generateStaticParams() {
  return Object.keys(SERVICES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const svc = SERVICES[slug];
  if (!svc) return { title: 'Service Not Found' };
  return {
    title:       svc.metaTitle,
    description: svc.metaDesc,
    alternates:  { canonical: `https://hireandhire.in/services/${slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const svc = SERVICES[slug];
  if (!svc) notFound();

  return (
    <div className="min-h-screen bg-ink-void">
      {/* Hero */}
      <section className="pt-28 pb-16 bg-ink-deep border-b border-ink-border">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Services
          </p>
          <h1
            className="font-display font-black text-text-primary leading-tight mb-4"
            style={{ fontSize: 'clamp(34px, 4.5vw, 60px)' }}
          >
            {svc.name}
          </h1>
          <p className="font-body text-xl text-amber-brand mb-4">{svc.tagline}</p>
          <p className="font-body text-lg text-text-secondary max-w-xl">{svc.description}</p>
        </div>
      </section>

      {/* What's included + Who it's for */}
      <section className="py-20 bg-ink-void">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Included */}
          <div>
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
              What&rsquo;s Included
            </p>
            <h2 className="font-display font-black text-text-primary mb-6"
              style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
              Every piece includes:
            </h2>
            <ul className="space-y-3">
              {svc.included.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center mt-0.5 shrink-0"
                    style={{ background: colors.emerald.pale }}>
                    <Check size={11} style={{ color: colors.emerald.brand }} />
                  </span>
                  <span className="font-body text-sm text-text-secondary">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Sample output */}
          <div>
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
              Sample Output
            </p>
            <h2 className="font-display font-black text-text-primary mb-4"
              style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
              What to expect.
            </h2>
            <div className="rounded-xl border p-6"
              style={{ background: colors.ink.raised, borderColor: colors.border.amber }}>
              <p className="font-body text-sm text-text-secondary leading-relaxed">{svc.sampleOutput}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="py-16 bg-ink-deep border-y border-ink-border">
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-amber-brand mb-4">
            Who It&rsquo;s For
          </p>
          <h2 className="font-display font-black text-text-primary mb-10"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
            Built for these teams.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {svc.forWho.map((fw) => (
              <div key={fw.title} className="card-hover rounded-xl border p-6"
                style={{ background: colors.ink.base, borderColor: colors.ink.border }}>
                <h3 className="font-display font-bold text-lg text-text-primary mb-2">{fw.title}</h3>
                <p className="font-body text-sm text-text-secondary leading-relaxed">{fw.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="py-20" style={{ background: colors.amber.faint }}>
        <div className="max-w-[1100px] mx-auto px-5 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-black text-text-primary mb-2"
              style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
              Ready to get started?
            </h2>
            <p className="font-body text-text-secondary">
              Submit a brief or{' '}
              <Link href="/pricing" className="text-amber-brand hover:underline">see our packages →</Link>
            </p>
          </div>
          <Link
            href={`/contact?service=${encodeURIComponent(svc.name)}`}
            className="inline-flex items-center gap-2 font-heading font-bold text-sm bg-amber-brand hover:bg-amber-burn text-ink-void h-12 px-7 rounded-lg transition-colors shrink-0"
          >
            Get a Quote <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
