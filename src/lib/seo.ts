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
    images: [{ url: `${SITE_URL}/images/og-home.jpg`, width: 1200, height: 630 }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Content Writing Agency India | HIRE n HIRE',
    description: "India's dedicated content writing partner.",
    site: TWITTER_HANDLE,
    images: [`${SITE_URL}/images/og-home.jpg`],
  },
  alternates: { canonical: SITE_URL },
};

export const blogIndexMetadata: Metadata = {
  title: 'Content Writing Blog | SEO Tips & Strategy | HIRE n HIRE',
  description:
    'Practical content writing tips, SEO strategy, and case studies from HIRE n HIRE — your dedicated content writing partner.',
  openGraph: {
    title: 'Content Writing Blog | HIRE n HIRE',
    url: `${SITE_URL}/blog`,
    siteName: SITE_NAME,
    locale: 'en_IN',
    type: 'website',
  },
  alternates: { canonical: `${SITE_URL}/blog` },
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
  logo: `${SITE_URL}/images/logo.png`,
  description:
    'Content writing agency specialising in SEO blogs, web copy, and Content as a Service.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Chennai',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://linkedin.com/company/hireandhire',
    'https://instagram.com/hireandhire',
  ],
};

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: SITE_NAME,
  description: 'Dedicated content writing agency for corporates, marketing agencies and web builders.',
  url: SITE_URL,
  telephone: '',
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
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/logo.png` },
    },
    image: post.og_image_url || post.cover_image_url || `${SITE_URL}/images/og-home.jpg`,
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
