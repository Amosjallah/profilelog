import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Profile Logistics: The Stationery Clinic — Tema & Accra, Ghana. Call 027 298 3503 or email profilelogistics@gmail.com.',
  keywords: ['contact', 'customer service', 'support', 'Profile Logistics', 'Tema', 'Accra', 'Ghana'],
  openGraph: {
    title: 'Contact Us | Profile Logistics: The Stationery Clinic',
    description: 'Reach us in Tema or Accra for stationery, equipment, and technical support.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Contact — Profile Logistics: The Stationery Clinic', type: 'image/png' }],
    url: '/contact',
    locale: 'en',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us | Profile Logistics: The Stationery Clinic',
    description: 'Office & stationery support across Greater Accra.',
    images: ['/opengraph-image'],
  },
  alternates: { canonical: '/contact' },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
