import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SRS Engineers | Government Electrical Contractor | Pune, India',
  description:
    'SRS Engineers is a leading Government Electrical Contracting and Consultancy Company delivering reliable, innovative, and cost-effective electrical solutions across Pan India.',
  keywords: 'electrical contractor, government electrical, HT LT contracting, substation, transformer, panel manufacturing, Pune, India',
  alternates: {
    canonical: 'https://srsengineers.info',
  },
  verification: {
    google: 'google-site-verification-code-placeholder',
  },
  openGraph: {
    title: 'SRS Engineers | Engineering Excellence. Powering Tomorrow.',
    description:
      'Leading Government Electrical Contracting Company in Pune, serving clients across Pan India.',
    type: 'website',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://srsengineers.info/#organization',
      'name': 'SRS Engineers',
      'url': 'https://srsengineers.info',
      'logo': 'https://srsengineers.info/logo.png',
      'sameAs': [
        'https://www.linkedin.com/company/srsengineers',
        'https://facebook.com/srsengineers'
      ]
    },
    {
      '@type': 'LocalBusiness',
      '@id': 'https://srsengineers.info/#localbusiness',
      'name': 'SRS Engineers',
      'image': 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80',
      'telephone': '+91 88888 88888',
      'url': 'https://srsengineers.info',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'Pune-Mumbai Highway, Shivajinagar',
        'addressLocality': 'Pune',
        'addressRegion': 'Maharashtra',
        'postalCode': '411005',
        'addressCountry': 'IN'
      },
      'geo': {
        '@type': 'GeoCoordinates',
        'latitude': 18.5204,
        'longitude': 73.8567
      },
      'priceRange': '$$',
      'openingHoursSpecification': {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        'opens': '09:00',
        'closes': '18:00'
      }
    }
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID || 'G-E6Y7VZZW86';

  return (
    <html lang="en">
      <head>
        {/* Schema.org Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>
        {/* Google Analytics 4 (GA4) */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gaId}');
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
