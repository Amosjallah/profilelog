import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shop',
  description:
    'Browse the full catalog at Profile Logistics: The Stationery Clinic. Replace this description in app/(store)/shop/layout.tsx or Admin SEO settings.',
  keywords: ['shop', 'stationery', 'office supplies', 'Profile Logistics', 'Tema', 'Accra'],
  openGraph: {
    title: 'Shop | Profile Logistics: The Stationery Clinic',
    description: 'Browse products and collections — customize Open Graph text in shop/layout.tsx.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Shop — Profile Logistics: The Stationery Clinic', type: 'image/png' }],
    url: '/shop',
    type: 'website',
    locale: 'en',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shop | Profile Logistics: The Stationery Clinic',
    description: 'Browse our full collection — customize in shop/layout.tsx.',
    images: [{ url: '/opengraph-image', alt: 'Shop — Profile Logistics: The Stationery Clinic' }],
  },
  alternates: { canonical: '/shop' },
};

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
