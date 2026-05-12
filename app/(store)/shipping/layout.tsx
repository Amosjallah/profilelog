import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shipping Information',
  description:
    'Shipping policy and delivery information for Profile Logistics: The Stationery Clinic. Customize regions and timelines in this file and on the shipping page.',
  keywords: ['shipping', 'delivery', 'order tracking', 'Profile Logistics: The Stationery Clinic', 'Ghana', 'Tema', 'Accra'],
  openGraph: {
    title: 'Shipping | Profile Logistics: The Stationery Clinic',
    description: 'Delivery options and timelines — customize in shipping/layout.tsx.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Shipping — Profile Logistics: The Stationery Clinic' }],
    url: '/shipping',
  },
  twitter: { card: 'summary_large_image', title: 'Shipping | Profile Logistics: The Stationery Clinic', images: ['/opengraph-image'] },
  alternates: { canonical: '/shipping' },
};

export default function ShippingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
