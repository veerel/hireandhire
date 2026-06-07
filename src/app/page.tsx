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
import type { Metadata } from 'next';

export const metadata: Metadata = homeMetadata;

export default function HomePage() {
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
        <ProofSection />
        <PackagesSection />
        <BlogPreview />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
