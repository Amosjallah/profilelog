import type { Metadata } from "next";
import Script from "next/script";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import "./globals.css";
import {
  DEFAULT_BRAND_ACCENT,
  DEFAULT_BRAND_HIGHLIGHT,
  DEFAULT_BRAND_PRIMARY,
  DEFAULT_SITE_DESCRIPTION,
  DEFAULT_SITE_LOGO_PATH,
  DEFAULT_SITE_NAME,
  DEFAULT_SITE_TAGLINE,
  DEFAULT_SITE_URL,
} from "@/lib/site-config";

const siteUrl = (process.env.NEXT_PUBLIC_APP_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');
const siteName = process.env.NEXT_PUBLIC_SITE_NAME || DEFAULT_SITE_NAME;
const siteTagline = process.env.NEXT_PUBLIC_SITE_TAGLINE || DEFAULT_SITE_TAGLINE;
const siteDescription =
  process.env.NEXT_PUBLIC_SITE_DESCRIPTION || DEFAULT_SITE_DESCRIPTION;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | ${siteTagline}`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    'Profile Logistics',
    'Stationery Clinic',
    'office stationery Ghana',
    'Tema',
    'Accra',
    'office equipment Ghana',
    'money counting machine',
    'printer servicing Ghana',
    'A4 paper Ghana',
  ],
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  category: 'Shopping',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    shortcut: '/favicon.ico',
  },
  manifest: '/manifest.webmanifest',
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
  },
  openGraph: {
    type: 'website',
    locale: 'en',
    url: siteUrl,
    title: `${siteName} | ${siteTagline}`,
    description: siteDescription,
    siteName: siteName,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: `${siteName} — ${siteTagline}`,
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteName} | ${siteTagline}`,
    description: siteDescription,
    images: [{ url: '/opengraph-image', alt: `${siteName} — ${siteTagline}` }],
    creator: process.env.NEXT_PUBLIC_TWITTER_CREATOR || '',
    site: process.env.NEXT_PUBLIC_TWITTER_SITE || '',
  },
  alternates: {
    canonical: siteUrl,
  },
  other: {
    'theme-color': DEFAULT_BRAND_PRIMARY,
    'msapplication-TileColor': DEFAULT_BRAND_PRIMARY,
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black-translucent',
    'apple-mobile-web-app-title': siteName,
    'format-detection': 'telephone=no',
  },
};

// Google Analytics Measurement ID
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
// Google reCAPTCHA v3 Site Key
const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Read per-request so .env.local is applied (module-scope can be empty on first eval).
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
  const supabasePublicBoot = JSON.stringify({ url: supabaseUrl, anon: supabaseAnon });

  return (
    <html
      lang="en"
      style={{
        ['--color-primary' as string]: DEFAULT_BRAND_PRIMARY,
        ['--color-accent' as string]: DEFAULT_BRAND_ACCENT,
        ['--color-cyan' as string]: DEFAULT_BRAND_HIGHLIGHT,
      }}
    >
      <head>
        {/* Public Supabase URL + anon key (safe to expose). Meta tags are a reliable fallback if boot script is empty. */}
        <meta name="pl-supabase-url" content={supabaseUrl} />
        <meta name="pl-supabase-anon" content={supabaseAnon} />
        <script
          id="__pl_supabase_public"
          dangerouslySetInnerHTML={{
            __html: `window.__PL_SUPABASE__=Object.assign(window.__PL_SUPABASE__||{},${supabasePublicBoot});`,
          }}
        />
        <link
          href="https://cdn.jsdelivr.net/npm/remixicon@4.1.0/fonts/remixicon.css"
          rel="stylesheet"
        />
        {/* FAVICON — Add favicon.ico, favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png, icon-192.png, icon-512.png under /public (see /public/ASSETS_GUIDE.md) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- App Router root layout: fonts apply to all pages */}
        <link href="https://fonts.googleapis.com/css2?family=Pacifico&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

        {/* Organization Schema */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": siteName,
          "url": siteUrl,
          "logo": { "@type": "ImageObject", "url": `${siteUrl}${DEFAULT_SITE_LOGO_PATH}`, "width": 512, "height": 512 },
          "image": `${siteUrl}/og-image.png`,
          "description": siteDescription,
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": process.env.NEXT_PUBLIC_STORE_PHONE_E164 || "+233272983503",
            "contactType": "customer service",
            "availableLanguage": ["en"]
          },
          "address": {
            "@type": "PostalAddress",
            "addressLocality": process.env.NEXT_PUBLIC_STORE_CITY || "Tema & Accra",
            "addressRegion": process.env.NEXT_PUBLIC_STORE_REGION || "Greater Accra",
            "addressCountry": process.env.NEXT_PUBLIC_STORE_COUNTRY || "GH"
          }
        })}} />

        {/* WebSite Schema with SearchAction */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": siteName,
          "url": siteUrl,
          "description": siteDescription,
          "inLanguage": "en",
          "potentialAction": {
            "@type": "SearchAction",
            "target": { "@type": "EntryPoint", "urlTemplate": `${siteUrl}/shop?search={search_term_string}` },
            "query-input": "required name=search_term_string"
          }
        })}} />

        {/* FAQ Schema for rich results */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "Where are you located?", "acceptedAnswer": { "@type": "Answer", "text": "Profile Logistics serves customers from Tema and Accra, Ghana. See our contact page for directions and hours." } },
            { "@type": "Question", "name": "How can I contact the store?", "acceptedAnswer": { "@type": "Answer", "text": "Call 027 298 3503, email profilelogistics@gmail.com, or use the contact form on our website." } },
            { "@type": "Question", "name": "What payment methods do you accept?", "acceptedAnswer": { "@type": "Answer", "text": "See checkout for available payment options." } }
          ]
        })}} />

        {/* LocalBusiness / Store schema for Google My Business */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify((() => {
          const phone = process.env.NEXT_PUBLIC_STORE_PHONE || process.env.NEXT_PUBLIC_STORE_PHONE_E164 || '+233272983503';
          const email = process.env.NEXT_PUBLIC_STORE_EMAIL || 'profilelogistics@gmail.com';
          const address = {
            '@type': 'PostalAddress',
            streetAddress: process.env.NEXT_PUBLIC_STORE_ADDRESS || 'Tema & Accra',
            addressLocality: process.env.NEXT_PUBLIC_STORE_CITY || 'Tema',
            addressRegion: process.env.NEXT_PUBLIC_STORE_REGION || 'Greater Accra',
            addressCountry: process.env.NEXT_PUBLIC_STORE_COUNTRY || 'GH',
          };
          const sameAs = [
            process.env.NEXT_PUBLIC_FACEBOOK_URL,
            process.env.NEXT_PUBLIC_INSTAGRAM_URL,
            process.env.NEXT_PUBLIC_TIKTOK_URL,
            process.env.NEXT_PUBLIC_SNAPCHAT_URL,
            process.env.NEXT_PUBLIC_TWITTER_URL,
          ].filter(Boolean);
          return {
            '@context': 'https://schema.org',
            '@type': 'Store',
            name: siteName,
            description: siteDescription,
            url: siteUrl,
            image: `${siteUrl}/og-image.png`,
            logo: `${siteUrl}${DEFAULT_SITE_LOGO_PATH}`,
            priceRange: '$$',
            currenciesAccepted: 'GHS',
            paymentAccepted: 'Mobile Money, Card',
            openingHours: 'Mo-Sa 08:00-18:00',
            telephone: phone,
            ...(email && { email }),
            address,
            sameAs,
            potentialAction: {
              '@type': 'OrderAction',
              target: { '@type': 'EntryPoint', urlTemplate: `${siteUrl}/shop` },
              deliveryMethod: 'http://purl.org/goodrelations/v1#DeliveryModeOwnFleet',
            },
          };
        })())}} />
      </head>

      {/* Google Analytics */}
      {GA_MEASUREMENT_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}', {
                page_path: window.location.pathname,
              });
            `}
          </Script>
        </>
      )}

      {/* Google reCAPTCHA v3 */}
      {RECAPTCHA_SITE_KEY && (
        <Script
          src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`}
          strategy="afterInteractive"
        />
      )}

      <body className="antialiased font-sans overflow-x-hidden">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[10000] focus:px-6 focus:py-3 focus:bg-primary focus:text-white focus:rounded-lg focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>
        <CartProvider>
          <WishlistProvider>
            <div id="main-content">
              {children}
            </div>
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
