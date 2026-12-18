import type { Metadata } from 'next';
import { Playfair_Display, Syne, DM_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const syne = Syne({
  variable: '--font-syne',
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  display: 'swap',
});

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'HIRE n HIRE — Content Writing Agency',
  description:
    "HIRE n HIRE is India's dedicated content writing agency. We write SEO blogs, web copy, white papers & CaaS retainers for corporates, agencies & web builders.",
  icons: {
    icon: [{ url: '/favicon.png?v=2', type: 'image/png' }],
    apple: { url: '/favicon.png?v=2' },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${syne.variable} ${dmSans.variable}`}
    >
      <body className="min-h-full bg-ink-void text-text-primary antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
