import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: "Privacy policy for Profile Logistics: The Stationery Clinic. How we collect, use, and protect your personal data when you shop with us.",
  keywords: ['privacy policy', 'data protection', 'personal information', 'Profile Logistics', 'Ghana', 'Greater Accra'],
  openGraph: {
    title: "Privacy Policy | Profile Logistics: The Stationery Clinic",
    description: "How we handle and protect your data.",
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: "Privacy Policy — Profile Logistics: The Stationery Clinic" }],
    url: '/privacy',
  },
  twitter: { card: 'summary_large_image', title: "Privacy Policy | Profile Logistics: The Stationery Clinic", images: ['/opengraph-image'] },
  alternates: { canonical: '/privacy' },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
