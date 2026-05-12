# Supabase Database Migrations

This folder contains SQL migrations for the e-commerce store. The app uses **Supabase only** (auth, database, storage); there is no other backend or database.

## Fast path: push all migrations from your PC (recommended)

1. In Supabase go to **Project Settings** → **Database** and copy your **Database password** (for the `postgres` user — not the anon or service_role API keys).

2. Add to `.env.local` in the project root (do not commit real passwords):

   ```bash
   SUPABASE_DB_PASSWORD=your_database_password_here
   ```

3. From the project root:

   ```bash
   npm run db:push
   ```

   If you get **hostname / DNS / Cloudflare** errors with `db:push`, use the Node migrator instead (same env vars):

   ```bash
   npm run db:migrate
   ```

   It runs every file in `supabase/migrations/` using the `pg` driver (often works when the Go-based CLI cannot resolve `db.*.supabase.co`). Optionally set **`SUPABASE_AWS_REGION`** (from Dashboard → Infrastructure) so it can also try the **session pooler** host.

**Best for a new or empty project.** If you already ran some SQL manually and objects partially exist, fix errors in the dashboard or use a fresh project.

## Alternative: one bundled file (SQL Editor)

1. Open [Supabase Dashboard](https://supabase.com/dashboard) → your project → **SQL Editor**.
2. Open `supabase/bundle_all_migrations.sql` in this repo, copy the **entire** file, paste into a new query, and run **once** on an empty project.

## Migration order (`supabase/migrations/`)

1. `20260209000000_complete_schema.sql` — Full schema: extensions, enums, tables, functions, triggers, RLS, storage buckets.
2. `20260227000000_contact_submissions.sql` — `contact_submissions` table.
3. `20260315000000_admin_rls_products_categories.sql` — Admin CRUD policies for products/categories.
4. `20260318000000_full_rls_verification_and_fixes.sql` — RLS audit and fixes.
5. `20260318120000_store_contact_phone_address.sql` — Default store contact seed (Profile Logistics).
6. `20260429021000_drop_guest_orders_select.sql` — Policy tidy-up.
7. `20260503140000_relax_orders_insert_policy.sql` — Orders insert policy.

## Supabase CLI (manual)

```bash
npx supabase link --project-ref YOUR_PROJECT_REF -p YOUR_DB_PASSWORD
npx supabase db push
```

Project ref is the subdomain in `https://YOUR_PROJECT_REF.supabase.co`.

### Security

- **RLS is enabled** on all tables
- **Users can only access their own data**
- **Products and blog posts are public**
- **Admin functions require authentication**

## Customization

Add new timestamped SQL files under `supabase/migrations/` (or use `npx supabase migration new` with the CLI).

## Schema overview

### Core

- **profiles** — User profile information
- **addresses** — Shipping and billing addresses
- **products** — Product catalog
- **product_variants** — Product options
- **categories** — Product categories

### E-commerce

- **orders**, **order_items**, **cart_items**, **wishlist_items**, **reviews**

### Marketing / support

- **coupons**, **loyalty_points**, **loyalty_transactions**, **blog_posts**
- **support_tickets**, **support_messages**, **return_requests**, **return_items**, **notifications**, **contact_submissions**

## Next steps after migrations

1. Confirm `.env.local`: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`.
2. Grant admin: `npm run set-admin -- your@email.com` or SQL on `public.profiles`.
3. Add products in the admin panel.

## Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
- [Storage Policies](https://supabase.com/docs/guides/storage)

## Troubleshooting

- **Migration fails:** Prefer an empty project for the first full apply. Check the SQL error in the terminal or Supabase logs.
- **RLS issues:** Confirm the user is signed in and policies match your use case.

---

**Ready to deploy?** Run `npm run db:push` (with `SUPABASE_DB_PASSWORD` set) or paste `bundle_all_migrations.sql` in the SQL Editor.
