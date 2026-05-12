/**
 * Seed Money Handling, Office Equipment, Consumables & Accessories, and Maintenance & Service.
 * Same behaviour as seed-office-stationery: upsert by slug; add image only if product has none.
 *
 * Usage:
 *   npm run seed:extended-catalog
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

/** Unsplash — allowed in next.config remotePatterns */
const U = {
  posCash: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&w=800&q=80',
  moneyStack: 'https://images.unsplash.com/photo-1615992174117-9d977d3d7bcf?auto=format&fit=crop&w=800&q=80',
  coins: 'https://images.unsplash.com/photo-1579621970795-87facc2f976d?auto=format&fit=crop&w=800&q=80',
  countingMachine: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80',
  safe: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a0e?auto=format&fit=crop&w=800&q=80',
  vault: 'https://images.unsplash.com/photo-1586528116311-cddccb0d6a8c?auto=format&fit=crop&w=800&q=80',
  cashBox: 'https://images.unsplash.com/photo-1601597111158-2fceff292cdc?auto=format&fit=crop&w=800&q=80',
  tray: 'https://images.unsplash.com/photo-1554224226-6e5f12e0b2e0?auto=format&fit=crop&w=800&q=80',
  barcodeScanner: 'https://images.unsplash.com/photo-1565020651914-2e6a9caccf6f?auto=format&fit=crop&w=800&q=80',
  atm: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80',
  securityBag: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
  bands: 'https://images.unsplash.com/photo-1611526316658-e71e6c2eee9c?auto=format&fit=crop&w=800&q=80',
  stampOffice: 'https://images.unsplash.com/photo-1566454419290-0a831c6f685d?auto=format&fit=crop&w=800&q=80',
  trolley: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=800&q=80',
  desktopPc: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=800&q=80',
  laptop: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80',
  printer: 'https://images.unsplash.com/photo-1612815154858-60aa4fecda9a?auto=format&fit=crop&w=800&q=80',
  copier: 'https://images.unsplash.com/photo-1612815154858-60aa4fecda9a?auto=format&fit=crop&w=800&q=80',
  scanner: 'https://images.unsplash.com/photo-1585386959988-a4155224b0bb?auto=format&fit=crop&w=800&q=80',
  shredder: 'https://images.unsplash.com/photo-1586953208278-fa3ce2e2035c?auto=format&fit=crop&w=800&q=80',
  projector: 'https://images.unsplash.com/photo-1478720568477-152d9b164e63?auto=format&fit=crop&w=800&q=80',
  phone: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80',
  intercom: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80',
  ups: 'https://images.unsplash.com/photo-1591799264318-7e6ef8dd7ee4?auto=format&fit=crop&w=800&q=80',
  ac: 'https://images.unsplash.com/photo-1631540565645-9e498072a066?auto=format&fit=crop&w=800&q=80',
  fan: 'https://images.unsplash.com/photo-1567006531378-1e8c7b96f8c4?auto=format&fit=crop&w=800&q=80',
  fridge: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=800&q=80',
  waterDispenser: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=800&q=80',
  filingCabinet: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80',
  officeChair: 'https://images.unsplash.com/photo-1580480055273-228c32506cf0?auto=format&fit=crop&w=800&q=80',
  executiveDesk: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80',
  reception: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  waitingChair: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80',
  shelves: 'https://images.unsplash.com/photo-1595428774223-94117f6702af?auto=format&fit=crop&w=800&q=80',
  noticeBoard: 'https://images.unsplash.com/photo-1516387938699-a935d463232c?auto=format&fit=crop&w=800&q=80',
  whiteboard: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
  cctv: 'https://images.unsplash.com/photo-1557597774-9d27358b51a6?auto=format&fit=crop&w=800&q=80',
  biometric: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
  toner: 'https://images.unsplash.com/photo-1614624532983-4ce03382d569?auto=format&fit=crop&w=800&q=80',
  ink: 'https://images.unsplash.com/photo-1612815154858-60aa4fecda9a?auto=format&fit=crop&w=800&q=80',
  ribbon: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80',
  usbDrive: 'https://images.unsplash.com/photo-1586953208278-fa3ce2e2035c?auto=format&fit=crop&w=800&q=80',
  hardDrive: 'https://images.unsplash.com/photo-1597872200969-cb565b83dbdd?auto=format&fit=crop&w=800&q=80',
  cdDvd: 'https://images.unsplash.com/photo-1544115769-2a8241b68b82?auto=format&fit=crop&w=800&q=80',
  mouse: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80',
  keyboard: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
  hdmi: 'https://images.unsplash.com/photo-1625937759427-56fdf61f962c?auto=format&fit=crop&w=800&q=80',
  extension: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80',
  powerCable: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80',
  networkCable: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80',
  router: 'https://images.unsplash.com/photo-1606904825846-0ebf9e5e2f0b?auto=format&fit=crop&w=800&q=80',
  battery: 'https://images.unsplash.com/photo-1599458252573-2566c8e9a0e0?auto=format&fit=crop&w=800&q=80',
  cleaning: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=800&q=80',
  tissue: 'https://images.unsplash.com/photo-1584464491033-fac8b84a6e90?auto=format&fit=crop&w=800&q=80',
  sanitizer: 'https://images.unsplash.com/photo-1584308666744-24d5c474e2ae?auto=format&fit=crop&w=800&q=80',
  dustbin: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80',
  airFreshener: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
  cups: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80',
  coffee: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
  techRepair: 'https://images.unsplash.com/photo-1581092160562-40aa8d5e91c6?auto=format&fit=crop&w=800&q=80',
  wrench: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80',
  networkTech: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80',
  electrical: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=800&q=80',
  plumbing: 'https://images.unsplash.com/photo-1585704032915-c3400ca195cf?auto=format&fit=crop&w=800&q=80',
  furnitureFix: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
  software: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
  cleaningService: 'https://images.unsplash.com/photo-1527510128389-8e0f8e2f2e23?auto=format&fit=crop&w=800&q=80',
  pest: 'https://images.unsplash.com/photo-1589579234094-6b2d2e83c5d2?auto=format&fit=crop&w=800&q=80',
  fireExtinguisher: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?auto=format&fit=crop&w=800&q=80',
  generator: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
  acService: 'https://images.unsplash.com/photo-1631540565645-9e498072a066?auto=format&fit=crop&w=800&q=80',
};

/** @type {Array<{ skuPrefix: string, category: object, items: [string, number, string, string][] }>} */
const SECTIONS = [
  {
    skuPrefix: 'seed-mhe',
    category: {
      name: 'Money Handling Equipment',
      slug: 'money-handling-equipment',
      description:
        'Cash counters, detectors, safes, POS, and security accessories for banks, retailers, and businesses.',
      position: 20,
      image_url:
        'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=80',
    },
    items: [
      ['Cash Counting Machines', 4500, U.countingMachine, 'Fast, accurate banknote counting — new & serviced units.'],
      ['Fake Note Detectors', 850, U.moneyStack, 'UV / MG counterfeit detection for teller desks and shops.'],
      ['Coin Counting Machines', 3200, U.coins, 'Electric coin sorters and counters for bulk cash handling.'],
      ['Currency Sorting Machines', 12000, U.countingMachine, 'Multi-denomination sorting for high-volume operations.'],
      ['Money Safes', 2800, U.safe, 'Electronic and key safes — fire-rated options available.'],
      ['Vault Cabinets', 15000, U.vault, 'Heavy-duty vault cabinets for secure storage.'],
      ['Cash Boxes', 180, U.cashBox, 'Portable steel cash boxes with trays and locks.'],
      ['Teller Cash Trays', 95, U.tray, 'Organiser trays for notes and coins at the counter.'],
      ['POS Machines', 2200, U.posCash, 'POS terminals and accessories — consult for integration.'],
      ['Cheque Scanners', 1900, U.barcodeScanner, 'Desktop cheque capture and MICR readers.'],
      ['Passbook Printers', 2400, U.printer, 'Passbook update printers for financial institutions.'],
      ['Currency Bundling Bands', 45, U.bands, 'Straps and bands for note bundles.'],
      ['Deposit Bags', 35, U.securityBag, 'Tamper-evident deposit and transit bags.'],
      ['Security Cash Bags', 55, U.securityBag, 'Reinforced bags for armoured and internal cash movement.'],
      ['ATM Consumables', 120, U.atm, 'Rolls, cassettes, and ATM-grade supplies — model-specific.'],
      ['Teller Stamps', 85, U.stampOffice, 'Dating and endorsement stamps for teller use.'],
      ['Cash Movement Trolleys', 650, U.trolley, 'Secure trolleys for intra-branch cash transport.'],
    ],
  },
  {
    skuPrefix: 'seed-oe',
    category: {
      name: 'Office Equipment',
      slug: 'office-equipment',
      description:
        'Computers, print & scan, climate, furniture, and security systems for modern workplaces.',
      position: 30,
      image_url:
        'https://images.unsplash.com/photo-1497215842969-222cb0701978?auto=format&fit=crop&w=1200&q=80',
    },
    items: [
      ['Desktop Computers', 3500, U.desktopPc, 'Business desktops — configure RAM, storage, and warranty.'],
      ['Laptops', 4200, U.laptop, 'Productivity laptops — brands and specs to order.'],
      ['Printers', 1800, U.printer, 'Inkjet and laser printers — office and heavy-duty models.'],
      ['Photocopiers', 6500, U.copier, 'Multifunction copiers — sales, lease, and service.'],
      ['Scanners', 950, U.scanner, 'Document and flatbed scanners for digitisation.'],
      ['Shredders', 720, U.shredder, 'Cross-cut and strip-cut shredders for confidential waste.'],
      ['Projectors', 2100, U.projector, 'Ceiling and portable projectors for meeting rooms.'],
      ['Telephones', 280, U.phone, 'Desk phones, cordless sets, and PBX handsets.'],
      ['Intercom Systems', 1400, U.intercom, 'Door and room intercom kits for offices and receptions.'],
      ['UPS (Uninterruptible Power Supply)', 1100, U.ups, 'Line-interactive and online UPS — sizing by load.'],
      ['Air Conditioners', 4500, U.ac, 'Split and window units — supply and installation.'],
      ['Fans', 350, U.fan, 'Pedestal, wall, and ceiling fans.'],
      ['Refrigerators', 3200, U.fridge, 'Office refrigerators and water chillers.'],
      ['Water Dispensers', 890, U.waterDispenser, 'Hot & cold floor and tabletop dispensers.'],
      ['Filing Cabinets', 1100, U.filingCabinet, 'Metal filing cabinets — 2, 3, and 4 drawer.'],
      ['Office Chairs', 680, U.officeChair, 'Ergonomic and mesh task chairs.'],
      ['Executive Tables', 2200, U.executiveDesk, 'Executive desks and workstation tops.'],
      ['Reception Desks', 2800, U.reception, 'Modular reception counters.'],
      ['Waiting Chairs', 420, U.waitingChair, 'Visitor and waiting-area seating.'],
      ['Shelves', 750, U.shelves, 'Steel shelving and boltless racks for storage rooms.'],
      ['Notice Boards', 185, U.noticeBoard, 'Cork, felt, and magnetic notice boards.'],
      ['Whiteboards', 320, U.whiteboard, 'Magnetic whiteboards — wall-mounted and mobile stands.'],
      ['CCTV Systems', 3800, U.cctv, 'IP camera kits, NVRs, and installation support.'],
      ['Biometric Attendance Machines', 1650, U.biometric, 'Fingerprint and face attendance terminals.'],
    ],
  },
  {
    skuPrefix: 'seed-ca',
    category: {
      name: 'Consumables & Accessories',
      slug: 'consumables-accessories',
      description:
        'Toners, media, cables, hygiene supplies, and break-room essentials — restocked regularly.',
      position: 40,
      image_url:
        'https://images.unsplash.com/photo-1614624532983-4ce03382d569?auto=format&fit=crop&w=1200&q=80',
    },
    items: [
      ['Printer Toners', 220, U.toner, 'OEM and compatible toner — specify printer model.'],
      ['Ink Cartridges', 95, U.ink, 'Inkjet cartridges — black and colour sets.'],
      ['Ribbons', 55, U.ribbon, 'Dot-matrix and POS printer ribbons.'],
      ['Flash Drives', 85, U.usbDrive, 'USB sticks — assorted capacities.'],
      ['External Hard Drives', 550, U.hardDrive, 'Portable HDDs and SSDs for backup.'],
      ['CDs/DVDs', 8, U.cdDvd, 'Recordable discs — spindle and jewel cases.'],
      ['Mouse', 45, U.mouse, 'Wired and wireless optical mice.'],
      ['Keyboard', 75, U.keyboard, 'USB and wireless keyboards.'],
      ['HDMI Cables', 35, U.hdmi, 'Standard and high-speed HDMI leads — assorted lengths.'],
      ['Extension Boards', 60, U.extension, 'Surge-protected multi-socket boards.'],
      ['Power Cables', 25, U.powerCable, 'IEC and figure-8 power cords.'],
      ['Network Cables', 28, U.networkCable, 'Cat5e/Cat6 patch leads.'],
      ['Router Accessories', 120, U.router, 'Antennas, power adapters, and mounting kits.'],
      ['Batteries', 18, U.battery, 'AA/AAA and specialist cells — bulk packs.'],
      ['Calculator Batteries', 12, U.battery, 'Button cells for desk calculators.'],
      ['Cleaning Sprays', 35, U.cleaning, 'Screen and multi-surface cleaners — safe for office use.'],
      ['Tissue Papers', 48, U.tissue, 'Facial tissue boxes and jumbo rolls.'],
      ['Hand Towels', 55, U.tissue, 'Folded and roll hand towels for washrooms.'],
      ['Hand Sanitizers', 38, U.sanitizer, 'Gel and liquid dispensers refills.'],
      ['Dustbins', 95, U.dustbin, 'Pedal and swing-top office bins.'],
      ['Bin Liners', 42, U.dustbin, 'Heavy-duty refuse sacks — assorted sizes.'],
      ['Air Fresheners', 28, U.airFreshener, 'Refills and dispensers for washrooms and lobbies.'],
      ['Disposable Cups', 32, U.cups, 'Paper and plastic cups for water and vending.'],
      ['Tea/Coffee Supplies', 65, U.coffee, 'Tea bags, instant coffee, and sachets — office packs.'],
    ],
  },
  {
    skuPrefix: 'seed-ms',
    category: {
      name: 'Maintenance & Service',
      slug: 'maintenance-service',
      description:
        'On-site and workshop support for print, IT, power, HVAC, security, and facilities — contact for SLA quotes.',
      position: 50,
      image_url:
        'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80',
    },
    items: [
      ['Printer Servicing', 250, U.techRepair, 'Cleaning, calibration, and roller replacement — per visit or contract.'],
      ['Photocopier Maintenance', 400, U.copier, 'PM kits, drums, and fuser service for MFDs.'],
      ['Computer Repairs', 200, U.desktopPc, 'Hardware diagnostics, OS repair, and upgrades.'],
      ['Network Maintenance', 350, U.networkTech, 'Cabling checks, Wi-Fi tuning, switch configuration.'],
      ['CCTV Maintenance', 300, U.cctv, 'Lens cleaning, recording health checks, and firmware updates.'],
      ['Air Conditioner Servicing', 280, U.acService, 'Filter deep-clean, gas top-up where applicable, leak checks.'],
      ['Generator Maintenance', 450, U.generator, 'Oil change, filters, load testing, and auto-start checks.'],
      ['Electrical Repairs', 220, U.electrical, 'Certified sparkies for circuits, sockets, and lighting.'],
      ['Plumbing Repairs', 200, U.plumbing, 'Washroom and kitchen plumbing for commercial units.'],
      ['Furniture Repairs', 180, U.furnitureFix, 'Chair gas lifts, desk reassembly, minor woodwork.'],
      ['Safe Lock Repairs', 320, U.safe, 'Locksmith support for safes and vault hardware.'],
      ['ATM Maintenance', 800, U.atm, 'Scheduled care and vendor-coordinated repairs.'],
      ['Software Installation', 150, U.software, 'Office suites, drivers, and line-of-business setup.'],
      ['Antivirus Renewal', 120, U.software, 'License renewals and endpoint deployment.'],
      ['System Upgrades', 280, U.techRepair, 'RAM, SSD, and OS migration projects.'],
      ['Office Deep Cleaning', 400, U.cleaningService, 'After-hours deep clean for floors, glass, and workstations.'],
      ['Pest Control Services', 350, U.pest, 'Scheduled visits for commercial premises — certified operators.'],
      ['Fire Extinguisher Servicing', 90, U.fireExtinguisher, 'Annual inspection, refill, and hydrotest coordination.'],
    ],
  },
];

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

async function main() {
  let total = 0;
  for (const section of SECTIONS) {
    const { data: catRow, error: catErr } = await supabase
      .from('categories')
      .upsert(section.category, { onConflict: 'slug' })
      .select('id')
      .single();

    if (catErr) {
      console.error('Category failed:', section.category.slug, catErr.message);
      process.exit(1);
    }

    const categoryId = catRow.id;
    console.log('\n' + section.category.name, `(${categoryId})`);

    const { skuPrefix } = section;
    for (const [name, price, image, shortDesc] of section.items) {
      const slug = slugify(name);
      const sku = `${skuPrefix}-${slug}`.slice(0, 80);

      const payload = {
        name,
        slug,
        sku,
        price,
        category_id: categoryId,
        status: 'active',
        quantity: 50,
        track_quantity: true,
        short_description: shortDesc,
        description:
          shortDesc +
          ' Contact Profile Logistics for availability, installation, and commercial pricing in Tema & Accra.',
        metadata: {},
      };

      const { data: prod, error: pErr } = await supabase
        .from('products')
        .upsert(payload, { onConflict: 'slug' })
        .select('id')
        .single();

      if (pErr) {
        console.error(`  ✗ ${name}:`, pErr.message);
        process.exit(1);
      }

      await ensurePrimaryImage(prod.id, image, name);
      console.log('  ✓', name);
      total += 1;
    }
  }

  console.log(`\nDone. ${total} products across ${SECTIONS.length} categories.`);
  console.log('Browse: /shop?category=money-handling-equipment (and other slugs).');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
