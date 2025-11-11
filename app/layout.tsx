import type { Metadata } from 'next';
import { Urbanist, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const urbanist = Urbanist({
  subsets: ['latin'],
  variable: '--font-urbanist'
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex'
});

export const metadata: Metadata = {
  title: 'XCXC Spectrum',
  description: 'An interactive micro-verse inspired by the motif “xcxc”.'
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${urbanist.variable} ${plexMono.variable}`}>
      <body className="bg-black text-white antialiased">{children}</body>
    </html>
  );
}
