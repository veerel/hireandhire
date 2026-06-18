import type { Metadata } from 'next';
import type { DbBlog } from '@/types';

export const SITE_URL = 'https://hireandhire.in';
export const SITE_NAME = 'HIRE n HIRE';
export const TWITTER_HANDLE = '@hireandhire';

// ─── Base metadata ────────────────────────────────────────────────
export const homeMetadata: Metadata = {
  title: 'Content Writing Agency India | Blog Writing & SEO Content | HIRE n HIRE',
  description:
    "HIRE n HIRE is India's dedicated content writing agency. We write SEO blogs, web copy, white papers & CaaS retainers for corporates, agencies & web builders. Based in Chennai.",
  keywords: ['content writing agency India', 'SEO content writing', 'blog writing service', 'CaaS', 'web copywriting Chennai'],
  openGraph: {
    title: 'Content Writing Agency India | HIRE n HIRE',
    description: "India's dedicated content writing partner for corporates, agencies & web builders.",
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [{ url: `${SITE_URL}/images/logo.jpg`, width: 1200, height: 630 }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Content Writing Agency India | HIRE n HIRE',
    description: "India's dedicated content writing partner.",
    site: TWITTER_HANDLE,
    images: [`${SITE_URL}/images/logo.jpg`],
  },
  alternates: { canonical: SITE_URL },
};

// Shared OG defaults for inner pages that don't have a custom image
function innerPageOG(title: string, description: string, path: string): Metadata['openGraph'] {
  return {
    title,
    description,
    url: `${SITE_URL}${path}`,
    siteName: SITE_NAME,
    images: [{ url: `${SITE_URL}/images/logo.jpg`, width: 1200, height: 630 }],
    locale: 'en_IN',
    type: 'website',
  };
}
function innerPageTwitter(title: string, description: string): Metadata['twitter'] {
  return {
    card: 'summary_large_image',
    title,
    description,
    site: TWITTER_HANDLE,
    images: [`${SITE_URL}/images/logo.jpg`],
  };
}

export const blogIndexMetadata: Metadata = {
  title: 'Content Writing Blog | SEO Tips & Strategy | HIRE n HIRE',
  description:
    'Practical content writing tips, SEO strategy, and case studies from HIRE n HIRE — your dedicated content writing partner.',
  openGraph: innerPageOG('Content Writing Blog | HIRE n HIRE', 'SEO tips, content strategy, and writing guides from India\'s dedicated content agency.', '/blog'),
  twitter: innerPageTwitter('Content Writing Blog | HIRE n HIRE', 'SEO tips, content strategy, and writing guides.'),
  alternates: { canonical: `${SITE_URL}/blog` },
};

export const innerPageMetadata: Record<string, Metadata> = {
  'how-we-do-it': {
    title: 'How We Write — Our Content Process | HIRE n HIRE',
    description: 'From brief to published in days. See how HIRE n HIRE researches, writes, and delivers SEO content for corporates, agencies & web builders.',
    openGraph: innerPageOG('How We Write | HIRE n HIRE', 'A clear 4-step process: brief, research, draft, rank. No agency runaround.', '/how-we-do-it'),
    twitter: innerPageTwitter('How We Write | HIRE n HIRE', 'Brief to published in days. Our 4-step content process explained.'),
    alternates: { canonical: `${SITE_URL}/how-we-do-it` },
  },
  'why-choose-us': {
    title: 'Why Choose HIRE n HIRE | Content Writing Partner India',
    description: 'Content-only focus, SEO-first writing, dedicated writers. See why corporates and agencies choose HIRE n HIRE over freelancers and full-service agencies.',
    openGraph: innerPageOG('Why HIRE n HIRE | Content Writing Partner', 'Content-only specialists. SEO-first by default. 3 decades of team experience.', '/why-choose-us'),
    twitter: innerPageTwitter('Why HIRE n HIRE', 'Content-only specialists trusted by 150+ clients across India.'),
    alternates: { canonical: `${SITE_URL}/why-choose-us` },
  },
  caas: {
    title: 'Content as a Service (CaaS) | Monthly Content Retainer | HIRE n HIRE',
    description: 'Content on autopilot. One retainer, one dedicated writer, guaranteed monthly volume across all formats. The content subscription built for serious publishers.',
    openGraph: innerPageOG('CaaS — Content on Autopilot | HIRE n HIRE', 'Monthly retainer. All formats. Guaranteed volume. Zero overhead.', '/caas'),
    twitter: innerPageTwitter('Content as a Service | HIRE n HIRE', 'One brief a month. Guaranteed word volume. All formats covered.'),
    alternates: { canonical: `${SITE_URL}/caas` },
  },
  pricing: {
    title: 'Content Writing Pricing & Packages | HIRE n HIRE',
    description: 'Transparent blog writing packages, CaaS retainer plans, and pay-per-word pricing. No hidden fees, no lock-in contracts.',
    openGraph: innerPageOG('Content Writing Pricing | HIRE n HIRE', 'Blog packages from ₹4,599/mo. CaaS plans from ₹13,499/mo. Pay per word available.', '/pricing'),
    twitter: innerPageTwitter('Content Writing Pricing | HIRE n HIRE', 'Simple, honest pricing. No hidden fees.'),
    alternates: { canonical: `${SITE_URL}/pricing` },
  },
  proof: {
    title: 'Client Results & Testimonials | HIRE n HIRE',
    description: 'Real SERP rankings, client testimonials, and case results from HIRE n HIRE — India\'s dedicated content writing agency.',
    openGraph: innerPageOG('Client Results & Testimonials | HIRE n HIRE', 'Page-one rankings, 150+ happy clients, 312% average ranking improvement.', '/proof'),
    twitter: innerPageTwitter('Client Results | HIRE n HIRE', 'Real rankings. Real clients. Real results.'),
    alternates: { canonical: `${SITE_URL}/proof` },
  },
  contact: {
    title: 'Contact HIRE n HIRE | Get a Content Writing Quote',
    description: 'Start your content brief or request a quote from HIRE n HIRE. We respond within 24 hours on business days. Based in Chennai, India.',
    openGraph: innerPageOG('Contact HIRE n HIRE', 'Submit a brief in 3 minutes. We respond within 24 hours.', '/contact'),
    twitter: innerPageTwitter('Contact HIRE n HIRE', 'Get a content writing quote in 24 hours.'),
    alternates: { canonical: `${SITE_URL}/contact` },
  },
  services: {
    title: 'Content Writing Services | HIRE n HIRE',
    description: 'Blog writing, web copywriting, SEO content, case studies, landing pages, white papers and more. All content formats from one dedicated agency.',
    openGraph: innerPageOG('Content Writing Services | HIRE n HIRE', 'Every format. Every industry. One content agency.', '/services'),
    twitter: innerPageTwitter('Content Writing Services | HIRE n HIRE', '10 content formats. One dedicated agency. Chennai, India.'),
    alternates: { canonical: `${SITE_URL}/services` },
  },
};

// ─── Dynamic metadata for blog post ──────────────────────────────
export function buildBlogPostMetadata(post: DbBlog): Metadata {
  const title = post.seo_title || post.title;
  const description =
    post.seo_description ||
    (post.body_html ? post.body_html.replace(/<[^>]*>/g, '').slice(0, 160) : '');
  const url = `${SITE_URL}/blog/${post.slug}`;

  return {
    title,
    description,
    keywords: post.focus_keyword ? [post.focus_keyword] : [],
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      images: post.og_image_url
        ? [{ url: post.og_image_url }]
        : post.cover_image_url
        ? [{ url: post.cover_image_url }]
        : [],
      locale: 'en_IN',
      type: 'article',
      publishedTime: post.published_at?.toString(),
      authors: [post.author_name],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      site: TWITTER_HANDLE,
    },
    alternates: { canonical: url },
  };
}

// ─── JSON-LD schemas ──────────────────────────────────────────────
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.jpg`,
  description:
    'Content writing agency specialising in SEO blogs, web copy, and Content as a Service.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Chennai',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.linkedin.com/company/hire-and-hire',
    'https://instagram.com/hireandhire',
  ],
};

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: SITE_NAME,
  description: 'Dedicated content writing agency for corporates, marketing agencies and web builders.',
  url: SITE_URL,
  email: 'sales@hireandhire.in',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Chennai',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
  priceRange: '₹₹',
  openingHours: 'Mo-Fr 09:00-18:00',
};

export function buildBlogPostingSchema(post: DbBlog) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.seo_description || '',
    url: `${SITE_URL}/blog/${post.slug}`,
    datePublished: post.published_at,
    dateModified: post.updated_at,
    author: {
      '@type': 'Organization',
      name: post.author_name || SITE_NAME,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/logo.jpg` },
    },
    image: post.og_image_url || post.cover_image_url || `${SITE_URL}/images/logo.jpg`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${post.slug}` },
  };
}

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
