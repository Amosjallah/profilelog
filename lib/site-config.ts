/** Default public site copy when env vars are unset (Profile Logistics: The Stationery Clinic). */

/** Logo-derived brand tokens (navy wordmark, red swoosh, cyan icons). Override via Admin → Appearance or env. */
export const DEFAULT_BRAND_PRIMARY =
  process.env.NEXT_PUBLIC_BRAND_PRIMARY?.trim() || '#0D1B45';
export const DEFAULT_BRAND_ACCENT =
  process.env.NEXT_PUBLIC_BRAND_ACCENT?.trim() || '#CC1414';
export const DEFAULT_BRAND_HIGHLIGHT =
  process.env.NEXT_PUBLIC_BRAND_HIGHLIGHT?.trim() || '#1ABCDF';

export const DEFAULT_SITE_NAME = 'Profile Logistics: The Stationery Clinic';

export const DEFAULT_SITE_TAGLINE = 'QUALITY IS SIMPLE.';

export const DEFAULT_SITE_DESCRIPTION =
  'Stationery and office solutions in Tema & Accra, Ghana. Quality stationery, office equipment, money-handling machines, consumables, maintenance, and business support for organizations, schools, offices, and individuals.';

export const DEFAULT_SITE_URL = 'https://business.site';

export const DEFAULT_CONTACT_EMAIL = 'profilelogistics@gmail.com';

export const DEFAULT_SOCIAL_FACEBOOK = '';

/** Public path to default storefront logo (file in /public). */
export const DEFAULT_SITE_LOGO_PATH = '/profile-logistics-logo.png';
