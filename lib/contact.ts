/** Default store phone when CMS / env not set */
export const DEFAULT_CONTACT_PHONE = process.env.NEXT_PUBLIC_STORE_PHONE || '027 298 3503';

/** Default store location when CMS not set */
export const DEFAULT_CONTACT_ADDRESS =
  process.env.NEXT_PUBLIC_STORE_ADDRESS || 'Tema & Accra, Ghana';

/** Google Maps search for the store */
export const DEFAULT_CONTACT_MAP_LINK =
  process.env.NEXT_PUBLIC_STORE_MAP_LINK ||
  'https://maps.google.com/?q=Profile+Logistics+Tema+Accra+Ghana';

/** Apply default contact values only when a field is missing. */
export function applyCanonicalContact(s: Record<string, string>): void {
  if (!s['contact_phone']?.trim()) s['contact_phone'] = DEFAULT_CONTACT_PHONE;
  if (!s['contact_address']?.trim()) s['contact_address'] = DEFAULT_CONTACT_ADDRESS;
  if (!s['contact_map_link']?.trim()) s['contact_map_link'] = DEFAULT_CONTACT_MAP_LINK;
}

/**
 * Digits for wa.me (no +). Ghana: leading 0 → 233…
 */
export function toWhatsAppNumber(phone: string): string {
  if (!phone) return '';
  let digits = phone.replace(/\D/g, '');
  if (digits.startsWith('0') && digits.length >= 10) digits = '233' + digits.slice(1);
  if (digits.startsWith('233')) return digits;
  return digits;
}
