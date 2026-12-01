import './globals.css';
import type { Metadata } from 'next';
import { IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import { AnalyticsConsent } from '@/components/analytics-consent';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import { JsonLd } from '@/components/json-ld';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700']
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500']
});

export const metadata: Metadata = {
  title: {
    default: 'OptiPix - Free Image Compressor, Converter & Background Remover',
    template: '%s | OptiPix',
  },
  description: 'Professional tool to compress images, convert formats (JPG, PNG, WEBP, AVIF, ICO, SVG), and automatically remove backgrounds. Free, fast, and privacy-focused.',
  keywords: [
    'image compressor', 'compress jpeg', 'compress png', 'image converter',
    'convert to webp', 'convert to avif', 'remove background', 'background remover',
    'free image tool', 'no upload image compressor', 'privacy focused'
  ],
  authors: [{ name: 'OptiPix Team' }],
  creator: 'OptiPix',
  publisher: 'OptiPix',
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://optipix.dhakalasmin.com.np'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'OptiPix - Ultimate Image Optimization Tool',
    description: 'Compress, convert, and edit images locally in your browser. No uploads, no sign-up.',
    url: process.env.NEXT_PUBLIC_BASE_URL || 'https://optipix.dhakalasmin.com.np',
    siteName: 'OptiPix',
    images: [
      {
        url: '/og-image.png', // We should make sure this exists or user knows to add it
        width: 1200,
        height: 630,
        alt: 'OptiPix Dashboard',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OptiPix - Professional Image Tools',
    description: 'Compress, convert, and remove backgrounds instantly.',
    images: ['/og-image.png'], // Reusing OG image
    creator: '@optipix',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.ico', type: 'image/x-icon' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${plexSans.variable} ${plexMono.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen bg-background">
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background"
            >
              Skip to content
            </a>
            <Header />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
          <Toaster />
          <AnalyticsConsent />
          <JsonLd />
        </ThemeProvider>
      </body>
    </html>
  );
}