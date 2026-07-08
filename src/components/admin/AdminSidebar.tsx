'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import {
  BarChart2, MessageSquare, FileText, Star, Package,
  LogOut, Settings, ExternalLink,
} from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { colors } from '@/lib/theme';

const NAV = [
  { href: '/admin/dashboard', icon: BarChart2, label: 'Dashboard' },
];

const MANAGE = [
  { href: '/admin/enquiries', icon: MessageSquare, label: 'Enquiries' },
  { href: '/admin/blogs', icon: FileText, label: 'Blogs' },
  { href: '/admin/testimonials', icon: Star, label: 'Testimonials' },
  { href: '/admin/packages', icon: Package, label: 'Packages' },
];

interface AdminSidebarProps {
  unreadEnquiries?: number;
}

export default function AdminSidebar({ unreadEnquiries = 0 }: AdminSidebarProps) {
  const pathname = usePathname();

  function NavLink({ href, icon: Icon, label, badge }: {
    href: string; icon: React.ElementType; label: string; badge?: number;
  }) {
    const active = pathname === href;
    return (
      <Link
        href={href}
        className={cn(
          'flex items-center gap-3 px-3 py-2.5 rounded-lg font-heading text-sm font-medium transition-all',
          active
            ? 'text-amber-brand bg-amber-faint'
            : 'text-text-secondary hover:text-text-primary hover:bg-ink-raised'
        )}
      >
        <Icon size={16} />
        <span className="flex-1">{label}</span>
        {badge !== undefined && badge > 0 && (
          <span className="font-heading text-[10px] font-bold px-1.5 py-0.5 rounded-full text-ink-void"
            style={{ background: colors.amber.brand }}>
            {badge}
          </span>
        )}
      </Link>
    );
  }

  return (
    <aside
      className="hidden md:flex flex-col w-60 min-h-screen fixed left-0 top-0 border-r z-30"
      style={{ background: colors.ink.void, borderColor: colors.ink.border }}
    >
      {/* Logo */}
      <div className="px-5 py-5 border-b" style={{ borderColor: colors.ink.border }}>
        <p className="font-heading font-black text-text-primary">
          HnH <span style={{ color: colors.amber.brand }}>Admin</span>
        </p>
        <p className="font-body text-xs text-text-muted mt-0.5">Content Writing CMS</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-5 flex flex-col gap-1">
        {NAV.map((item) => <NavLink key={item.href} {...item} />)}

        <Separator className="my-3 bg-ink-border" />
        <p className="font-heading text-[9px] font-bold uppercase tracking-widest text-text-muted px-3 mb-1">Manage</p>

        {MANAGE.map((item) => (
          <NavLink
            key={item.href}
            {...item}
            badge={item.label === 'Enquiries' ? unreadEnquiries : undefined}
          />
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4 border-t" style={{ borderColor: colors.ink.border }}>
        <NavLink href="/admin/settings" icon={Settings} label="Settings" />
        <button
          onClick={() => signOut({ callbackUrl: `${window.location.origin}/` })}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-heading text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-ink-raised transition-all mt-1"
        >
          <ExternalLink size={16} />
          Return to Website
        </button>
        <button
          onClick={() => signOut({ callbackUrl: '/admin/login' })}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-heading text-sm font-medium text-text-secondary hover:text-red-400 hover:bg-red-950/20 transition-all mt-1"
        >
          <LogOut size={16} />
          Sign out
        </button>
      </div>
    </aside>
  );
}
