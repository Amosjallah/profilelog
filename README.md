# Profile Logistics: The Stationery Clinic — Storefront

Next.js e-commerce and admin experience for **Profile Logistics: The Stationery Clinic** (Tema & Accra, Ghana). Default public copy and SEO are aligned with the live brand; override specifics via `.env.local` and **Admin → Settings**.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in secrets (Supabase keys, payments, email, etc.). Public defaults in `.env.example` match `lib/site-config.ts` for local previews.

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run lint` — Run ESLint

## Customization

Configure the store via environment variables and **Admin → Settings** (site name, contact, payments, SEO, hero images, etc.). See `CUSTOMIZE.md` for a short checklist.

## Deployment

Deploy to [Vercel](https://vercel.com) or any Node-compatible host. Set production environment variables (especially `NEXT_PUBLIC_APP_URL`, Supabase keys, and payment provider keys). Ensure API route CORS in `app/api/**` includes your production hostname if it differs from `business.site`.

## License

See [LICENSE](./LICENSE).
