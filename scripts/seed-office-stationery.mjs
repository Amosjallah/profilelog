/**
 * Seed "Office Stationery" category + catalogue items with hero images (Unsplash).
 * Safe to re-run: upserts category/products by slug; adds primary image only if none exist.
 *
 * Usage:
 *   npm run seed:office-stationery
 *
 * Requires: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
 */

import { createClient } from '@supabase/supabase-js';

const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').replace(/\/$/, '');
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(url, key, {
  auth: { persistSession: false, autoRefreshToken: false },
});

/** @param {string} s */
function slugify(s) {
  return s
    .toLowerCase()
    .replace(/[()]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Stock Unsplash URLs (Next.js remotePatterns allow images.unsplash.com) */
const U = {
  paperReam:
    'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80',
  paperStack:
    'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80',
  envelopes:
    'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80',
  pens:
    'https://images.unsplash.com/photo-1583484963886-9ab9fe0eb2a7?auto=format&fit=crop&w=800&q=80',
  pencils:
    'https://images.unsplash.com/photo-1513542789411-b6d5b872a11d?auto=format&fit=crop&w=800&q=80',
  markers:
    'https://images.unsplash.com/photo-1516961649735-444a28f7f7c9?auto=format&fit=crop&w=800&q=80',
  highlighters:
    'https://images.unsplash.com/photo-1568204387769-8d4d08aee0c0?auto=format&fit=crop&w=800&q=80',
  deskSupplies:
    'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80',
  ruler:
    'https://images.unsplash.com/photo-1596496181871-967ee6c6a3e2?auto=format&fit=crop&w=800&q=80',
  stapler:
    'https://images.unsplash.com/photo-1625961827860-5df80e26d8b6?auto=format&fit=crop&w=800&q=80',
  staples:
    'https://images.unsplash.com/photo-1621944195038-5c8a55c7f1e1?auto=format&fit=crop&w=800&q=80',
  paperClips:
    'https://images.unsplash.com/photo-1598662913740-91e27d0c67ac?auto=format&fit=crop&w=800&q=80',
  binderClips:
    'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=800&q=80',
  officeDesk:
    'https://images.unsplash.com/photo-1497215842969-222cb0701978?auto=format&fit=crop&w=800&q=80',
  folders:
    'https://images.unsplash.com/photo-1568667256549-9a57a8f6e4c5?auto=format&fit=crop&w=800&q=80',
  filing:
    'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80',
  boxFiles:
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
  spiralNotebook:
    'https://images.unsplash.com/photo-1531346878377-f5b882e927d1?auto=format&fit=crop&w=800&q=80',
  linedPaper:
    'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=800&q=80',
  notepad:
    'https://images.unsplash.com/photo-1517686469429-8bdb35b1f9c9?auto=format&fit=crop&w=800&q=80',
  stickyNotes:
    'https://images.unsplash.com/photo-1511971535339-3522076459e0?auto=format&fit=crop&w=800&q=80',
  diary:
    'https://images.unsplash.com/photo-1543007630-9710e2a68a05?auto=format&fit=crop&w=800&q=80',
  calendar:
    'https://images.unsplash.com/photo-1506784983877-45594e4baad5?auto=format&fit=crop&w=800&q=80',
  notebookWriting:
    'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
  stamp:
    'https://images.unsplash.com/photo-1566454419290-0a831c6f685d?auto=format&fit=crop&w=800&q=80',
  glue:
    'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80',
  scissors:
    'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80',
  rubberBands:
    'https://images.unsplash.com/photo-1611526316658-e71e6c2eee9c?auto=format&fit=crop&w=800&q=80',
};

/**
 * name, price (GH₵), image, optional shortDescription, optional variants, optional metadata
 */
const ITEMS = [
  ['A4 Printing Paper', 120, U.paperReam, 'Quality A4 copier paper — reams and cartons available.'],
  ['Letterhead Paper', 95, U.paperStack, 'Custom or plain letterhead stock for professional correspondence.'],
  ['Envelopes', 25, U.envelopes, 'Various sizes — C4, C5, DL, and padded options.'],
  [
    'Pens (Blue, Black, Red)',
    5,
    U.pens,
    'Ballpoint pens — available in blue, black, and red ink.',
    [
      { name: 'Blue', sku: 'OS-PEN-BLUE', price: 5, option2: 'Blue', quantity: 200 },
      { name: 'Black', sku: 'OS-PEN-BLACK', price: 5, option2: 'Black', quantity: 200 },
      { name: 'Red', sku: 'OS-PEN-RED', price: 5, option2: 'Red', quantity: 150 },
    ],
    {
      product_options: {
        color: {
          values: ['Blue|#2563eb', 'Black|#171717', 'Red|#dc2626'],
        },
      },
    },
  ],
  ['Pencils', 3, U.pencils, 'HB writing and drawing pencils — boxes and singles.'],
  ['Permanent Markers', 12, U.markers, 'Permanent markers for labeling and signage.'],
  ['Highlighters', 10, U.highlighters, 'Fluorescent highlighters — assorted colours.'],
  ['Erasers', 4, U.deskSupplies, 'PVC-free erasers for pencil work.'],
  ['Sharpeners', 6, U.pencils, 'Manual and desk sharpeners.'],
  ['Rulers', 8, U.ruler, 'Plastic and metal rulers — 15 cm and 30 cm.'],
  ['Staplers', 35, U.stapler, 'Desktop staplers — standard and heavy-duty.'],
  ['Staple Pins', 15, U.staples, '26/6 and 24/6 staple strips — compatible packs.'],
  ['Paper Clips', 12, U.paperClips, 'Nickel-plated paper clips — assorted sizes.'],
  ['Binder Clips', 18, U.binderClips, 'Foldback clips for thick document bundles.'],
  ['Punching Machines', 85, U.officeDesk, 'Two-hole and multi-hole punch machines.'],
  ['Files and Folders', 22, U.folders, 'Manilla folders, suspension files, and dividers.'],
  ['Lever Arch Files', 38, U.filing, 'A4 lever arch files — spine labels included.'],
  ['Box Files', 45, U.boxFiles, 'Archive box files for storage and transport.'],
  ['Spiral Notebooks', 28, U.spiralNotebook, 'Spiral-bound notebooks — ruled and square.'],
  ['Exercise Books', 15, U.linedPaper, 'School exercise books — single and double line.'],
  ['Memo Pads', 18, U.notepad, 'Scratch pads and message slips.'],
  ['Sticky Notes', 20, U.stickyNotes, 'Post-it style notes — neon and pastel packs.'],
  ['Diaries', 55, U.diary, 'Daily and weekly planners — academic year options.'],
  ['Calendars', 40, U.calendar, 'Wall and desk calendars.'],
  ['Receipt Books', 32, U.notebookWriting, 'Duplicate and triplicate receipt books.'],
  ['Attendance Registers', 48, U.notebookWriting, 'Class and office attendance registers.'],
  ['Stamp Pads', 25, U.stamp, 'Felt stamp pads — blue, black, and red ink refill.'],
  ['Office Stamps', 65, U.stamp, 'Self-inking and traditional rubber date stamps.'],
  ['Glue/Gum', 10, U.glue, 'Liquid glue, glue sticks, and gum paste.'],
  ['Scissors', 22, U.scissors, 'Stainless steel office scissors — assorted sizes.'],
  ['Correction Fluid', 12, U.deskSupplies, 'White correction fluid and correction tape.'],
  ['Rubber Bands', 14, U.rubberBands, 'Natural rubber bands — assorted diameters.'],
];

const CATEGORY_SLUG = 'office-stationery';
const CATEGORY = {
  name: 'Office Stationery',
  slug: CATEGORY_SLUG,
  description:
    'Paper, pens, filing, and everyday desk essentials for schools, offices, and homes — quality stationery from Profile Logistics.',
  position: 5,
  status: 'active',
  image_url:
    'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1200&q=80',
};

async function ensurePrimaryImage(productId, imageUrl, altText) {
  const { data: existing, error: e1 } = await supabase
    .from('product_images')
    .select('id')
    .eq('product_id', productId)
    .limit(1);

  if (e1) throw e1;
  if (existing?.length) return;

  const { error: e2 } = await supabase.from('product_images').insert({
    product_id: productId,
    url: imageUrl,
    alt_text: altText,
    position: 0,
  });
  if (e2) throw e2;
}

async function syncVariants(productId, basePrice, variants) {
  if (!variants?.length) return;

  const { data: rows, error: listErr } = await supabase
    .from('product_variants')
    .select('id, sku')
    .eq('product_id', productId);

  if (listErr) throw listErr;
  const bySku = new Map((rows || []).map((r) => [r.sku, r.id]));

  for (const v of variants) {
    const row = {
      product_id: productId,
      name: v.name,
      sku: v.sku,
      price: v.price ?? basePrice,
      quantity: v.quantity ?? 100,
      option1: v.option1 ?? null,
      option2: v.option2 ?? null,
      option3: v.option3 ?? null,
    };
    const existingId = bySku.get(v.sku);
    if (existingId) {
      const { error } = await supabase.from('product_variants').update(row).eq('id', existingId);
      if (error) throw error;
    } else {
      const { error } = await supabase.from('product_variants').insert(row);
      if (error) throw error;
    }
  }
}

async function main() {
  const { data: catRow, error: catErr } = await supabase
    .from('categories')
    .upsert(CATEGORY, { onConflict: 'slug' })
    .select('id')
    .single();

  if (catErr) {
    console.error('Category upsert failed:', catErr.message);
    process.exit(1);
  }

  const categoryId = catRow.id;
  console.log('Category OK:', CATEGORY.name, `(${categoryId})`);

  for (const [name, price, image, shortDesc, variants, metadata] of ITEMS) {
    const slug = slugify(name);
    const sku = `seed-os-${slug}`.slice(0, 80);

    const payload = {
      name,
      slug,
      sku,
      price,
      category_id: categoryId,
      status: 'active',
      quantity: variants?.length ? 0 : 120,
      track_quantity: true,
      short_description: shortDesc || null,
      description:
        shortDesc ||
        `${name} — available in store. Contact us for bulk pricing (schools & businesses).`,
      metadata: metadata || {},
    };

    const { data: prod, error: pErr } = await supabase
      .from('products')
      .upsert(payload, { onConflict: 'slug' })
      .select('id')
      .single();

    if (pErr) {
      console.error(`Product failed (${name}):`, pErr.message);
      process.exit(1);
    }

    await ensurePrimaryImage(prod.id, image, name);
    await syncVariants(prod.id, price, variants);

    console.log('  ✓', name);
  }

  console.log('\nDone. Open /shop?category=office-stationery to browse.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
