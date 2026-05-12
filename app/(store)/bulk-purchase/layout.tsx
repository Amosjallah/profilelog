import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bulk Purchase',
  description:
    'Volume pricing and supply for schools, offices, and businesses. A4 paper, stationery, office equipment, consumables, and money-handling machines — Profile Logistics: The Stationery Clinic, Tema & Accra.',
  keywords: [
    'bulk stationery Ghana',
    'wholesale office supplies',
    'school stationery bulk',
    'corporate procurement Ghana',
    'A4 paper bulk Accra',
    'Profile Logistics',
    'Tema',
    'Accra',
  ],
  openGraph: {
    title: 'Bulk Purchase | Profile Logistics: The Stationery Clinic',
    description:
      'Request a quote for bulk stationery, equipment, and consumables. Serving organizations across Greater Accra and Ghana.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Bulk Purchase — Profile Logistics',
        type: 'image/png',
      },
    ],
    url: '/bulk-purchase',
    locale: 'en',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bulk Purchase | Profile Logistics',
    images: ['/opengraph-image'],
  },
  alternates: { canonical: '/bulk-purchase' },
};

export default function BulkPurchaseLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
