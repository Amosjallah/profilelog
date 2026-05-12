import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQs',
  description: "Frequently asked questions about Profile Logistics: The Stationery Clinic — shipping, payment methods, returns, wholesale pricing, delivery times, and more.",
  keywords: ['FAQ', 'frequently asked questions', 'shipping', 'payment methods', 'returns policy', 'wholesale pricing', 'Profile Logistics: The Stationery Clinic help'],
  openGraph: {
    title: "FAQs | Profile Logistics: The Stationery Clinic",
    description: "Find answers to common questions about orders, shipping, and returns.",
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: "FAQs — Profile Logistics: The Stationery Clinic" }],
    url: '/faqs',
  },
  twitter: { card: 'summary_large_image', title: "FAQs | Profile Logistics: The Stationery Clinic", images: ['/opengraph-image'] },
  alternates: { canonical: '/faqs' },
};

export default function FAQsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
