import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Categories',
  description:
    'Explore product categories at Profile Logistics: The Stationery Clinic. Update this summary in categories/layout.tsx or Admin SEO.',
  keywords: ['categories', 'shop by category', 'Profile Logistics', 'stationery catalog', 'office supplies', 'Ghana'],
  openGraph: {
    title: 'Categories | Profile Logistics: The Stationery Clinic',
    description: 'Browse all product categories — customize Open Graph copy here.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Categories — Profile Logistics: The Stationery Clinic', type: 'image/png' }],
    url: '/categories',
    locale: 'en',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Categories | Profile Logistics: The Stationery Clinic',
    description: 'Browse all product categories.',
    images: ['/opengraph-image'],
  },
  alternates: { canonical: '/categories' },
};

export default function CategoriesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
