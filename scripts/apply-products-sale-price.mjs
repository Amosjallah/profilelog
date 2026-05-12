/**
 * One-off: add products.sale_price if missing. Safe to run multiple times.
 * Uses SUPABASE_POSTGRES_URL or SUPABASE_DB_PASSWORD + NEXT_PUBLIC_SUPABASE_URL (same as db:migrate).
 *
 *   node --env-file=.env.local scripts/apply-products-sale-price.mjs
 */

import dns from 'node:dns';
import { readFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

dns.setDefaultResultOrder('ipv4first');

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function normalizePoolerConnectionString(raw) {
  try {
    const u = new URL(raw);
    if (!u.hostname.includes('pooler.supabase.com')) return raw;
    let user = decodeURIComponent(u.username);
    const bad = /^postgres\.([a-z0-9]+)\.supabase\.co$/i;
    const m = user.match(bad);
    if (m) {
      u.username = encodeURIComponent(`postgres.${m[1]}`);
      return u.toString();
    }
  } catch {
    /* noop */
  }
  return raw;
}

const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim().replace(/\/+$/, '');
const password = process.env.SUPABASE_DB_PASSWORD;
const dbUrlOverride = normalizePoolerConnectionString(
  (process.env.SUPABASE_POSTGRES_URL || process.env.DATABASE_URL || '').trim()
);
const awsRegion = (process.env.SUPABASE_AWS_REGION || '').trim();

if (!supabaseUrl) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL');
  process.exit(1);
}
if (!dbUrlOverride && !password) {
  console.error('Set SUPABASE_POSTGRES_URL or SUPABASE_DB_PASSWORD');
  process.exit(1);
}

const host = new URL(supabaseUrl).hostname;
const ref = host.split('.')[0];

function connectionCandidates() {
  const list = [];
  if (dbUrlOverride) {
    list.push(dbUrlOverride);
  }
  if (password) {
    const enc = encodeURIComponent(password);
    list.push(`postgresql://postgres:${enc}@db.${ref}.supabase.co:5432/postgres`);
    if (awsRegion) {
      list.push(
        `postgresql://postgres.${ref}:${enc}@aws-0-${awsRegion}.pooler.supabase.com:5432/postgres`
      );
    }
  }
  return [...new Set(list)];
}

const sqlPath = join(root, 'supabase', 'migrations', '20260512120000_products_sale_price.sql');
const sql = await readFile(sqlPath, 'utf8');

for (const connStr of connectionCandidates()) {
  const client = new pg.Client({
    connectionString: connStr,
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 25_000,
  });
  try {
    await client.connect();
    await client.query(sql);
    console.log('Applied sale_price column successfully.');
    await client.end();
    process.exit(0);
  } catch (e) {
    console.error('  →', e instanceof Error ? e.message : e);
    try {
      await client.end();
    } catch {
      /* noop */
    }
  }
}

console.error('Could not connect or apply migration. Run SQL in Supabase Dashboard → SQL Editor:');
console.error(sql);
process.exit(1);
