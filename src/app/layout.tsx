import type { Metadata } from 'next';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.pragha.in'),
  title: {
    default: 'Pragha | Natural Hair Oil for Growth & Dandruff Control',
    template: '%s | Pragha',
  },
  description:
    "Discover Pragha's heritage-inspired hair oils that nourish roots, calm dandruff, and restore luxurious shine using freshly infused botanicals.",
  category: 'beauty',
  authors: [{ name: 'Pragha Organics Team', url: 'https://www.pragha.in' }],
  creator: 'Pragha Organics',
  publisher: 'Pragha Organics',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Pragha',
    title: 'Pragha | Natural Hair Oil for Growth & Dandruff Control',
    description:
      'Nourish your scalp with Pragha—heritage hair oils crafted from hibiscus, amla, and poduthalai for growth, shine, and a flake-free finish.',
    locale: 'en_IN',
    images: [
      {
        url: '/PraghaOilShowcase.png',
        width: 1286,
        height: 1223,
        alt: 'Pragha Herbal and Poduthalai hair oils displayed together',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pragha | Natural Hair Oil for Growth & Dandruff Control',
    description:
      'Experience naturally stronger, shinier hair with Pragha’s botanically infused oils for growth and dandruff relief.',
    images: [
      {
        url: '/PraghaOilShowcase.png',
        alt: 'Pragha Herbal and Poduthalai hair oils displayed together',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
};

const organizationStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'OnlineStore',
  name: 'Pragha Organics',
  url: 'https://www.pragha.in',
  logo: 'https://www.pragha.in/logo.png',
  areaServed: {
    '@type': 'Country',
    name: 'India',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    telephone: '+918610437893',
    email: 'praghaorganics@gmail.com',
  },
  sameAs: [
    'https://www.instagram.com/praghanaturals/',
    'https://www.facebook.com/praghaorganics/',
  ],
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans bg-surface text-brand-primary antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationStructuredData).replace(/</g, '\\u003c'),
          }}
        />
        <GoogleAnalytics />
        <Header />
        <main className="min-h-screen w-full">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
