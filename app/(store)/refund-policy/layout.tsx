import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Refund Policy',
  description: "Refund policy for Profile Logistics: The Stationery Clinic. Learn about refund eligibility, timelines, and how to request a refund for your purchase.",
  keywords: ['refund policy', 'money back', 'purchase refund', 'Profile Logistics: The Stationery Clinic refund'],
  openGraph: {
    title: "Refund Policy | Profile Logistics: The Stationery Clinic",
    description: "Our refund policy and process.",
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: "Refund Policy — Profile Logistics: The Stationery Clinic" }],
    url: '/refund-policy',
  },
  twitter: { card: 'summary_large_image', title: "Refund Policy | Profile Logistics: The Stationery Clinic", images: ['/opengraph-image'] },
  alternates: { canonical: '/refund-policy' },
};

export default function RefundPolicyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
