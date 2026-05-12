import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Returns & Exchanges',
  description: "Returns and exchange policy for Profile Logistics: The Stationery Clinic. Easy returns process, conditions, and timelines for products purchased online or in-store.",
  keywords: ['returns policy', 'exchange policy', 'product returns', 'refund process', 'Profile Logistics: The Stationery Clinic returns'],
  openGraph: {
    title: "Returns | Profile Logistics: The Stationery Clinic",
    description: "Our returns and exchange policy.",
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: "Returns — Profile Logistics: The Stationery Clinic" }],
    url: '/returns',
  },
  twitter: { card: 'summary_large_image', title: "Returns | Profile Logistics: The Stationery Clinic", images: ['/opengraph-image'] },
  alternates: { canonical: '/returns' },
};

export default function ReturnsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
