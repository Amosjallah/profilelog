-- Promotional price used when CMS store-wide sale is enabled (admin sale-pricing, ProductForm).
-- Base list price remains in `price`; `sale_price` must be < `price` when set.

ALTER TABLE public.products
  ADD COLUMN IF NOT EXISTS sale_price numeric;

COMMENT ON COLUMN public.products.sale_price IS 'Optional sale unit price; storefront uses when store_wide_sale_enabled and value > 0 and < price.';
