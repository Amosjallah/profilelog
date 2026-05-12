import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Profile Logistics: The Stationery Clinic — replace with your story, mission, and values in about/layout.tsx and the About page.',
  keywords: ['about', 'our story', 'mission', 'Profile Logistics', 'Tema', 'Accra', 'stationery'],
  openGraph: {
    title: 'About Us | Profile Logistics: The Stationery Clinic',
    description: 'Our story — customize this blurb in about/layout.tsx.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'About — Profile Logistics: The Stationery Clinic', type: 'image/png' }],
    url: '/about',
    locale: 'en',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us | Profile Logistics: The Stationery Clinic',
    description: 'Our story and mission — customize for your brand.',
    images: ['/opengraph-image'],
  },
  alternates: { canonical: '/about' },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
