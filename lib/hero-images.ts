/**
 * Hero image paths under /public.
 * Home page uses all entries as the cinematic slider (see app/(store)/page.tsx).
 */

export const HERO_IMAGES = [
  '/hero-home-1-money-equipment.png',
  '/hero-home-2-office-supplies.png',
  '/hero-home-3-stationery-wide.png',
] as const;

/** Slides shown on the home hero (full-bleed slider). */
export const HERO_SLIDES_HOME = [...HERO_IMAGES];

/** Same pool for inner-page heroes (shop, about, etc.) — index wraps when needed. */
export const HERO_IMAGES_OTHER_PAGES = [...HERO_IMAGES];

/** Safe accessor for optional hero backgrounds on inner routes. */
export function heroBackgroundAt(index: number): string | undefined {
  if (HERO_IMAGES_OTHER_PAGES.length === 0) return undefined;
  return HERO_IMAGES_OTHER_PAGES[Math.abs(index) % HERO_IMAGES_OTHER_PAGES.length];
}
