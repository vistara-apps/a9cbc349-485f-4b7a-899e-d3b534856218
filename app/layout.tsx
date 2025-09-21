import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'PetPal AI - Virtual Pet Care',
  description: 'Craft unique AI companions and foster them through community-driven challenges',
  keywords: ['AI pets', 'virtual pets', 'Base', 'blockchain', 'community'],
  openGraph: {
    title: 'PetPal AI',
    description: 'Craft unique AI companions and foster them through community-driven challenges',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
