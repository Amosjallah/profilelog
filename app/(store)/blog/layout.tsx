import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Read updates from Profile Logistics: The Stationery Clinic — tips, guides, and announcements. Customize in blog/layout.tsx.',
  keywords: ['blog', 'news', 'guides', 'Profile Logistics', 'stationery tips', 'office', 'Ghana'],
  openGraph: {
    title: 'Blog | Profile Logistics: The Stationery Clinic',
    description: 'Tips, guides, and updates — customize Open Graph text here.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Blog — Profile Logistics: The Stationery Clinic' }],
    url: '/blog',
  },
  twitter: { card: 'summary_large_image', title: 'Blog | Profile Logistics: The Stationery Clinic', images: ['/opengraph-image'] },
  alternates: { canonical: '/blog' },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
