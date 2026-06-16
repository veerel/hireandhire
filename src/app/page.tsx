export const dynamic = 'force-dynamic';

import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import CustomCursor from '@/components/shared/CustomCursor';
import HeroSection from '@/components/landing/HeroSection';
import MarqueeStrip from '@/components/landing/MarqueeStrip';
import PositionSection from '@/components/landing/PositionSection';
import ServicesBento from '@/components/landing/ServicesBento';
import AuthoritySection from '@/components/landing/AuthoritySection';
import ProofSection from '@/components/landing/ProofSection';
import PackagesSection from '@/components/landing/PackagesSection';
import BlogPreview from '@/components/landing/BlogPreview';
import CTASection from '@/components/landing/CTASection';
import { organizationSchema, localBusinessSchema, homeMetadata } from '@/lib/seo';
import { query } from '@/lib/db';
import type { Metadata } from 'next';
import type { DbTestimonial, DbPackage, DbPackageFeature } from '@/types';

export const metadata: Metadata = homeMetadata;

async function getHomeData() {
  try {
    const [testimonials, packages, features] = await Promise.all([
      query<DbTestimonial>(
        'SELECT * FROM testimonials WHERE is_visible = true ORDER BY display_order ASC, created_at DESC'
      ),
      query<DbPackage>(
        "SELECT * FROM packages WHERE is_visible = true AND type = 'blog' ORDER BY display_order ASC LIMIT 3"
      ),
      query<DbPackageFeature>(
        'SELECT * FROM package_features ORDER BY sort_order ASC'
      ),
    ]);

    const packagesWithFeatures = packages.map((pkg) => ({
      ...pkg,
      features: features.filter((f) => f.package_id === pkg.id).map((f) => f.feature),
    }));

    return { testimonials, packages: packagesWithFeatures };
  } catch {
    return { testimonials: [], packages: [] };
  }
}

export default async function HomePage() {
  const { testimonials, packages } = await getHomeData();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <CustomCursor />
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeStrip />
        <PositionSection />
        <ServicesBento />
        <AuthoritySection />
        <ProofSection testimonials={testimonials} />
        <PackagesSection packages={packages} />
        <BlogPreview />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
