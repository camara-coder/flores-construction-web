import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Flores Siding LLC | Building Excellence',
  description: 'Premium residential and commercial siding and construction services. Building the future, restoring the past.',
  keywords: ['siding', 'construction', 'remodeling', 'residential', 'commercial', 'Flores Siding'],
  authors: [{ name: 'Flores Siding LLC' }],
  openGraph: {
    title: 'Flores Siding LLC',
    description: 'Premium residential and commercial siding and construction services',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-charcoal text-white`}
      >
        {children}
      </body>
    </html>
  );
}
