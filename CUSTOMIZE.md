# Customization Checklist

Profile Logistics defaults are wired in `lib/site-config.ts`, `lib/contact.ts`, and CMS fallbacks. Use this list for secrets, assets, and go-live checks.

## Secrets & integrations

- [ ] Copy `.env.example` → `.env.local` and set Supabase, Resend, Paystack/Stripe (if used), reCAPTCHA, and SMS keys.
- [ ] Set `NEXT_PUBLIC_APP_URL` to your live URL (and update API CORS regex in `app/api/orders/create`, `notifications`, `customers/upsert-from-order` if the hostname is not `business.site`).
- [ ] Optional: `NEXT_PUBLIC_VAPID_PUBLIC_KEY` for Web Push (`components/PushNotificationManager.tsx`).

## Assets

- [ ] Add favicons and PWA icons under `/public` (`favicon.ico`, `icon-192.png`, `icon-512.png`, etc.).
- [ ] Add hero images in `lib/hero-images.ts` if you use sliders or page heroes.
- [ ] Upload a logo in **Admin → Settings** (replaces the admin login text block if you switch to an image later).

## Data & content

- [ ] Run Supabase migrations; align `store_settings` (phone, email, address, social links) with production.
- [ ] Add your Facebook URL to settings when you have it (`NEXT_PUBLIC_FACEBOOK_URL` is optional until then).
- [ ] Review Terms, Privacy, Shipping, FAQ, and Contact pages for any policy specifics.

## Verification

- [ ] Search the repo for `YOUR_` and resolve any stragglers (template secrets in `.env.example` and `supabase/README.md` are expected).
- [ ] `npm run build` locally before deploying.
