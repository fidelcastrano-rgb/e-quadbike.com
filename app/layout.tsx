import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.e-quadbike.co.uk'),
  title: {
    default: 'Electric Quad Bikes UK | Premium Electric ATV | e-quadbike.co.uk',
    template: '%s | e-quadbike.co.uk',
  },
  description: 'Discover premium electric quad bikes for adults, kids, and off-road adventures. Shop high-performance battery-powered ATVs with fast UK delivery.',
  keywords: [
    'electric quad bikes',
    'electric ATV',
    'buy quad bike uk',
    'electric off-road vehicles',
    'kids electric quad',
    'electric dirt bikes uk',
    'electric cargo bike uk',
    'road legal electric quad'
  ],
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://www.e-quadbike.co.uk/',
    title: 'Electric Quad Bikes UK | Premium Electric ATV | e-quadbike.co.uk',
    description: 'Discover premium electric quad bikes for adults, kids, and off-road adventures. Shop high-performance battery-powered ATVs with fast UK delivery.',
    siteName: 'e-quadbike.co.uk',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'e-quadbike.co.uk - Premium Electric ATVs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Electric Quad Bikes UK | Premium Electric ATV | e-quadbike.co.uk',
    description: 'Discover premium electric quad bikes for adults, kids, and off-road adventures. Shop high-performance battery-powered ATVs with fast UK delivery.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://www.e-quadbike.co.uk/',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#050505' },
    { media: '(prefers-color-scheme: dark)', color: '#050505' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen bg-[#050505] text-white font-sans antialiased flex flex-col relative overflow-x-hidden" suppressHydrationWarning>
        {/* Premium Elegant Dark Ambient Gradients */}
        <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-emerald-950/25 via-transparent to-transparent pointer-events-none z-0" />
        <div className="absolute inset-x-0 bottom-0 h-[800px] bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none z-0" />
        
        <Navbar />
        <main className="flex-1 relative z-10 w-full">
          {children}
        </main>
        <Footer />
        
        {/* Decorative Side Text */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 -rotate-90 origin-left text-[9px] tracking-[0.5em] text-white/10 uppercase font-bold pointer-events-none hidden xl:block">
          Future of Off-Roading
        </div>
      </body>
    </html>
  );
}
