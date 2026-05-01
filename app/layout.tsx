import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import ParallaxBG from '@/components/ParallaxBG';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const space = Space_Grotesk({ subsets: ['latin'], variable: '--font-space', display: 'swap' });
const jet = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jet', display: 'swap', fallback: ['ui-monospace', 'monospace'] });

export const metadata: Metadata = {
  title: 'Alan | Portfolio',
  description: 'Bilingual software developer portfolio — web, cloud, and data projects.',
  icons: { icon: '/logo.svg' },
  openGraph: {
    type: 'website',
    title: 'Alan | Portfolio',
    description: 'Click to access my portfolio! / ¡Haz clic para acceder a mi portafolio!',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0a0b0f',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${space.variable} ${jet.variable}`}>
      <body>
        <ParallaxBG />
        <div className="relative min-h-screen">{children}</div>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

