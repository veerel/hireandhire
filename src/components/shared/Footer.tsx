import Link from 'next/link';
import { Phone } from 'lucide-react';

const SERVICES = [
  { href: '/services/blog-writing',         label: 'Blog Writing' },
  { href: '/services/web-copywriting',      label: 'Web Copywriting' },
  { href: '/services/white-papers',         label: 'White Papers' },
  { href: '/services/product-descriptions', label: 'Product Descriptions' },
  { href: '/services/email-linkedin',       label: 'Email & LinkedIn' },
  { href: '/caas',                          label: 'Content as a Service' },
];

const COMPANY = [
  { href: '/',               label: 'Home' },
  { href: '/how-we-do-it',  label: 'How We Do It' },
  { href: '/why-choose-us', label: 'Why Choose Us' },
  { href: '/pricing',       label: 'Pricing' },
  { href: '/proof',         label: 'Client Results' },
  { href: '/blog',          label: 'Blog' },
  { href: '/contact',       label: 'Contact' },
];

const SOCIAL = [
  { href: 'https://www.linkedin.com/company/hire-and-hire', label: 'LinkedIn' },
];

export default function Footer() {
  return (
    <footer className="bg-ink-void border-t border-ink-border">
      <div className="max-w-[1100px] mx-auto px-5 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <p className="font-heading font-black text-xl text-text-primary mb-1">
              HIRE <span className="text-amber-brand">n</span> HIRE
            </p>
            <p className="font-body text-xs text-text-muted tracking-widest uppercase mb-4">
              Express to Impress
            </p>
            <p className="font-body text-sm text-text-secondary leading-relaxed">
              Your dedicated content writing partner — SEO blogs, web copy, white papers, and
              scalable CaaS retainers. Chennai, Tamil Nadu, India.
            </p>
          </div>

          {/* Services */}
          <div>
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-amber-brand mb-4">
              Services
            </p>
            <ul className="space-y-2">
              {SERVICES.map((s) => (
                <li key={s.href}>
                  <Link href={s.href}
                    className="font-body text-sm text-text-secondary hover:text-text-primary transition-colors">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-amber-brand mb-4">
              Company
            </p>
            <ul className="space-y-2">
              {COMPANY.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}
                    className="font-body text-sm text-text-secondary hover:text-text-primary transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-amber-brand mb-4">
              Connect
            </p>
            <ul className="space-y-2">
              {SOCIAL.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer"
                    className="font-body text-sm text-text-secondary hover:text-text-primary transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <p className="font-heading text-xs font-bold uppercase tracking-widest text-amber-brand mb-2">
                Phone
              </p>
              <a href="tel:+919791011174"
                className="font-body text-sm text-text-secondary hover:text-amber-brand transition-colors block mb-4">
                +91-97910 11174
              </a>
              <p className="font-heading text-xs font-bold uppercase tracking-widest text-amber-brand mb-2">
                Email
              </p>
              <a href="mailto:sales@hireandhire.in"
                className="font-body text-sm text-text-secondary hover:text-amber-brand transition-colors block mb-1">
                sales@hireandhire.in
              </a>
              <a href="mailto:nitish@hireandhire.in"
                className="font-body text-xs text-text-muted hover:text-amber-brand transition-colors block">
                nitish@hireandhire.in <span className="text-amber-brand/60">(priority)</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-ink-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-text-muted">
            © {new Date().getFullYear()} HIRE n HIRE. All rights reserved. · Chennai, India
          </p>
          <Link
            href="/admin/login"
            className="inline-flex items-center gap-1.5 font-heading text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg border transition-colors text-text-muted hover:text-amber-brand hover:border-amber-brand/40"
            style={{ borderColor: 'rgba(255,255,255,0.07)' }}
          >
            Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
