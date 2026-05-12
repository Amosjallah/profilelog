import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: "Terms of service and conditions of use for Profile Logistics: The Stationery Clinic. Your rights and responsibilities when shopping with us.",
  keywords: ['terms of service', 'terms and conditions', 'user agreement', 'Profile Logistics: The Stationery Clinic terms'],
  openGraph: {
    title: "Terms of Service | Profile Logistics: The Stationery Clinic",
    description: "Terms and conditions for using our store.",
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: "Terms — Profile Logistics: The Stationery Clinic" }],
    url: '/terms',
  },
  twitter: { card: 'summary_large_image', title: "Terms | Profile Logistics: The Stationery Clinic", images: ['/opengraph-image'] },
  alternates: { canonical: '/terms' },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
