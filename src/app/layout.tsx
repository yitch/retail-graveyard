import type { Metadata } from 'next';
import { IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import './globals.css';

const sans = IBM_Plex_Sans({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

const mono = IBM_Plex_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

export const metadata: Metadata = {
  title: 'Retail Graveyard | Singapore F&B Deaths 2015-2025',
  description:
    "A digital museum of Singapore's lost F&B establishments. Browse the planogram of dead businesses, read their obituaries, and leave a flower.",
  openGraph: {
    title: 'Retail Graveyard',
    description: 'Singapore F&B Deaths 2015-2025',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" data-scroll-behavior="smooth">
      <body
        className={`${sans.variable} ${mono.variable} antialiased bg-[#1a1a1a] text-[#E8E0D0]`}
        style={{ fontFamily: 'var(--font-sans), system-ui, sans-serif' }}
      >
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
