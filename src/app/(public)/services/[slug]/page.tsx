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
    ],
    sampleOutput: 'A 200-word product description for a wireless ergonomic keyboard — features translated to benefits, target keyword naturally placed, tone: professional-friendly.',
    metaTitle: 'Product Description Writing Service India | HIRE n HIRE',
    metaDesc:  'Bulk product description writing for e-commerce and retail. SEO-friendly, conversion-focused copy from HIRE n HIRE, Chennai.',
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
              <div key={fw.title} className="rounded-xl border p-6"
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
