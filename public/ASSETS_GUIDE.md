# Asset Replacement Guide

All previous project-specific images have been removed from this directory. Add your own assets before launch.

## Required assets

| File | Suggested size | Purpose |
|------|----------------|---------|
| `/public/favicon.ico` | multi-size ICO | Browser tab |
| `/public/favicon-16x16.png` | 16×16 | Small favicon |
| `/public/favicon-32x32.png` | 32×32 | Standard favicon |
| `/public/apple-touch-icon.png` | 180×180 | iOS home screen |
| `/public/icon-192.png` | 192×192 | PWA / notifications |
| `/public/icon-512.png` | 512×512 | PWA splash |
| `/public/logo.png` | as needed | Header/footer (or use uploaded logo in Admin) |
| `/public/og-image.png` | 1200×630 | Social sharing (optional if using `opengraph-image` route) |
| `/public/hero.jpg` | e.g. 1920×1080 | Hero (optional; configure in CMS or `lib/hero-images.ts`) |
| `/public/about.jpg` | flexible | About page image (optional) |

## Tools

- [RealFaviconGenerator](https://realfavicongenerator.net)
- [OG Image Playground](https://og-playground.vercel.app)
- [Squoosh](https://squoosh.app)

## Code references

After adding files, update `app/manifest.ts`, `app/layout.tsx` `metadata.icons`, and Admin → Settings (site logo / favicon) so URLs match your filenames.
