-- Canonical store contact (footer, contact page, WhatsApp, maps)
INSERT INTO public.store_settings (key, value, updated_at)
VALUES
  ('contact_phone', to_jsonb('027 298 3503'::text), now()),
  ('contact_address', to_jsonb('Tema & Accra, Ghana'::text), now()),
  ('contact_map_link', to_jsonb('https://maps.google.com/?q=Tema+Accra+Ghana+Profile+Logistics'::text), now()),
  ('contact_email', to_jsonb('profilelogistics@gmail.com'::text), now())
ON CONFLICT (key) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = now();
