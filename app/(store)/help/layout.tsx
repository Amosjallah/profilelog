import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Help Center',
  description: "Need help? Browse our help center for guides on ordering, shipping, payments, returns, and account management at Profile Logistics: The Stationery Clinic.",
  keywords: ['help center', 'customer support', 'order help', 'shipping help', 'Profile Logistics: The Stationery Clinic support'],
  openGraph: {
    title: "Help Center | Profile Logistics: The Stationery Clinic",
    description: "Find answers and get support.",
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: "Help — Profile Logistics: The Stationery Clinic" }],
    url: '/help',
  },
  twitter: { card: 'summary_large_image', title: "Help | Profile Logistics: The Stationery Clinic", images: ['/opengraph-image'] },
  alternates: { canonical: '/help' },
};

export default function HelpLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
