import { MetadataRoute } from 'next';
import { DEFAULT_SITE_DESCRIPTION, DEFAULT_SITE_NAME, DEFAULT_SITE_TAGLINE } from '@/lib/site-config';

export default function manifest(): MetadataRoute.Manifest {
  const short = 'Stationery Clinic';
  return {
    name: DEFAULT_SITE_NAME,
    short_name: short,
    description: DEFAULT_SITE_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#0D1B45',
    orientation: 'portrait-primary',
    categories: ['shopping', 'business', 'office'],
    lang: 'en',
    icons: [
      { src: '/favicon-32x32.png', sizes: '32x32', type: 'image/png', purpose: 'any' },
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png', purpose: 'any' },
    ],
    screenshots: [
      { src: '/og-image.png', sizes: '1200x630', type: 'image/png', label: `${DEFAULT_SITE_NAME} — ${DEFAULT_SITE_TAGLINE}` },
    ],
    shortcuts: [
      { name: 'Shop', short_name: 'Shop', description: 'Browse products', url: '/shop', icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }] },
      { name: 'Categories', short_name: 'Categories', description: 'Browse categories', url: '/categories', icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }] },
      { name: 'Contact', short_name: 'Contact', description: 'Get in touch', url: '/contact', icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }] },
    ],
    related_applications: [],
    prefer_related_applications: false,
  };
}
