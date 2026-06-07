'use client';

import AdminSidebar from './AdminSidebar';
import { useEffect, useState } from 'react';
import { colors } from '@/lib/theme';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    fetch('/api/enquiries?limit=1')
      .then((r) => r.json())
      .then((d) => setUnread(d.unread ?? 0))
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen flex" style={{ background: colors.ink.void }}>
      <AdminSidebar unreadEnquiries={unread} />
      <main className="flex-1 md:ml-60 min-h-screen">
        {children}
      </main>
    </div>
  );
}
