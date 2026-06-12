'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { colors } from '@/lib/theme';

const SERVICES = [
  { href: '/services/blog-writing',         label: 'Blog Writing' },
  { href: '/services/web-copywriting',      label: 'Web Copywriting' },
  { href: '/services/seo-content',          label: 'SEO Content' },
  { href: '/services/landing-pages',        label: 'Landing Pages' },
  { href: '/services/white-papers',         label: 'White Papers' },
  { href: '/services/case-studies',         label: 'Case Studies' },
  { href: '/services/thought-leadership',   label: 'Thought Leadership' },
  { href: '/services/product-descriptions', label: 'Product Descriptions' },
  { href: '/services/email-linkedin',       label: 'Email & LinkedIn' },
  { href: '/services/content-subscription', label: 'Pay Per Word' },
];

const NAV_LINKS = [
  { href: '/how-we-do-it',  label: 'How We Do It' },
  { href: '/why-choose-us', label: 'Why Choose Us' },
  { href: '/caas',          label: 'CaaS' },
  { href: '/pricing',       label: 'Pricing' },
  { href: '/blog',          label: 'Blog' },
  { href: '/proof',         label: 'Proof' },
  { href: '/contact',       label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled]         = useState(false);
  const [open, setOpen]                 = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimer                      = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function openDropdown() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  }

  function scheduleClose() {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 120);
  }

  const linkClass =
    'font-heading text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors duration-200';
  const ctaClass =
    'font-heading font-bold text-xs bg-amber-brand hover:bg-amber-burn text-ink-void px-4 py-2 rounded-lg transition-colors whitespace-nowrap';

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background:     scrolled ? `${colors.ink.void}f0` : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom:   scrolled ? `1px solid ${colors.ink.border}` : 'none',
      }}
    >
      <nav className="max-w-[1200px] mx-auto px-4 lg:px-10 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="font-heading font-black text-base text-text-primary tracking-tight shrink-0">
          HIRE <span className="text-amber-brand">n</span> HIRE
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center justify-center gap-5 flex-1">

          {/* Services dropdown */}
          <li
            className="relative"
            onMouseEnter={openDropdown}
            onMouseLeave={scheduleClose}
          >
            <button
              className={`${linkClass} flex items-center gap-1`}
              onClick={() => setServicesOpen((v) => !v)}
              aria-expanded={servicesOpen}
            >
              Services
              <ChevronDown
                size={12}
                className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {servicesOpen && (
              /* pt-2 instead of mt-2 — gap is now INSIDE the panel so the mouse
                 never leaves the li when crossing from button to panel */
              <div
                className="absolute top-full left-0 w-60 z-50 pt-2"
                onMouseEnter={openDropdown}
                onMouseLeave={scheduleClose}
              >
                <div
                  className="rounded-xl border py-2 overflow-hidden"
                  style={{ background: colors.ink.base, borderColor: colors.ink.border }}
                >
                  {/* "All services" header link */}
                  <Link
                    href="/services"
                    onClick={() => setServicesOpen(false)}
                    className="flex items-center justify-between px-4 py-2.5 font-heading text-[10px] font-bold uppercase tracking-widest text-amber-brand hover:bg-ink-raised transition-colors border-b mb-1"
                    style={{ borderColor: colors.ink.border }}
                  >
                    All Services
                    <span className="text-[10px]">→</span>
                  </Link>

                  {SERVICES.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      onClick={() => setServicesOpen(false)}
                      className="block px-4 py-2.5 font-heading text-xs font-medium text-text-secondary hover:text-amber-brand hover:bg-ink-raised transition-colors"
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </li>

          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={linkClass}>{l.label}</Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <Link href="/contact" className={`hidden lg:block ${ctaClass}`}>
          Start Writing →
        </Link>

        {/* Mobile hamburger */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger aria-label="Open menu" className="lg:hidden text-text-primary p-1 shrink-0">
            <Menu size={22} />
          </SheetTrigger>
          <SheetContent side="right" className="w-72 border-l border-ink-border bg-ink-void p-6 flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <span className="font-heading font-black text-text-primary">
                HIRE <span className="text-amber-brand">n</span> HIRE
              </span>
              <button onClick={() => setOpen(false)} className="text-text-secondary">
                <X size={20} />
              </button>
            </div>

            {/* Services section */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="font-heading text-[10px] font-bold uppercase tracking-widest text-amber-brand">
                  Services
                </p>
                <Link
                  href="/services"
                  onClick={() => setOpen(false)}
                  className="font-heading text-[10px] font-bold uppercase tracking-widest text-amber-brand/60 hover:text-amber-brand transition-colors"
                >
                  View all →
                </Link>
              </div>
              <ul className="flex flex-col gap-1">
                {SERVICES.map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      onClick={() => setOpen(false)}
                      className="font-heading text-sm font-medium text-text-secondary hover:text-amber-brand transition-colors py-1.5 block"
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="h-px bg-ink-border" />

            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-heading text-sm font-medium text-text-secondary hover:text-amber-brand transition-colors py-1.5 block"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className={`${ctaClass} text-center`}
            >
              Start Writing →
            </Link>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
