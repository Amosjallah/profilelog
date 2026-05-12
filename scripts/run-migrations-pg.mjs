/**
 * Apply supabase/migrations/*.sql using the Node.js `pg` driver (not the Supabase CLI).
 * Uses the same TCP/DNS stack as Node — often works when `supabase db push` fails with
 * "hostname resolving error" on Windows or in sandboxed terminals.
 *
 * Run: npm run db:migrate
 *
 * .env.local:
 *   NEXT_PUBLIC_SUPABASE_URL   (required — for project ref)
 *   SUPABASE_DB_PASSWORD       (unless SUPABASE_POSTGRES_URL / DATABASE_URL is set)
 *   SUPABASE_POSTGRES_URL      (optional — paste full URI from Dashboard → Database)
 *   SUPABASE_AWS_REGION        (optional — e.g. eu-west-1; tries session pooler after direct host)
 *
 * Use on a new/empty database. Re-running may fail if objects already exist.
 */

import dns from 'node:dns';
import { readdir, readFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

dns.setDefaultResultOrder('ipv4first');

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const migrationsDir = join(root, 'supabase', 'migrations');

/**
 * Some users paste a wrong pooler username like postgres.REF.supabase.co (invalid).
 * Pooler expects postgres.PROJECT_REF only.
 * @param {string} raw
 */
function normalizePoolerConnectionString(raw) {
  try {
    const u = new URL(raw);
    if (!u.hostname.includes('pooler.supabase.com')) return raw;
    let user = decodeURIComponent(u.username);
    const bad = /^postgres\.([a-z0-9]+)\.supabase\.co$/i;
    const m = user.match(bad);
    if (m) {
      const fixed = `postgres.${m[1]}`;
      console.warn(`[db:migrate] Fixed pooler username: "${user}" → "${fixed}"`);
      u.username = encodeURIComponent(fixed);
      return u.toString();
    }
  } catch {
    /* keep raw */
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
  console.error('[db:migrate] Missing NEXT_PUBLIC_SUPABASE_URL.');
  process.exit(1);
}

if (!dbUrlOverride && !password) {
  console.error('[db:migrate] Set SUPABASE_DB_PASSWORD or SUPABASE_POSTGRES_URL / DATABASE_URL.');
  process.exit(1);
}

let host;
try {
  host = new URL(supabaseUrl).hostname;
} catch {
  console.error('[db:migrate] Invalid NEXT_PUBLIC_SUPABASE_URL.');
  process.exit(1);
}

const ref = host.split('.')[0];
if (!ref || host !== `${ref}.supabase.co`) {
  console.error('[db:migrate] Expected hostname <ref>.supabase.co, got:', host);
  process.exit(1);
}

/** @returns {string[]} */
function connectionCandidates() {
  const list = [];
  if (dbUrlOverride) {
    list.push({ label: 'SUPABASE_POSTGRES_URL / DATABASE_URL', url: dbUrlOverride });
  }
  if (password) {
    const enc = encodeURIComponent(password);
    list.push({
      label: 'Direct (db.<ref>.supabase.co:5432)',
      url: `postgresql://postgres:${enc}@db.${ref}.supabase.co:5432/postgres`,
    });
    if (awsRegion) {
      list.push({
        label: `Session pooler (aws-0-${awsRegion}.pooler.supabase.com:5432)`,
        url: `postgresql://postgres.${ref}:${enc}@aws-0-${awsRegion}.pooler.supabase.com:5432/postgres`,
      });
    }
  }
  return list;
}

/** Deduplicate URLs by value, keep first label */
function uniqueCandidates() {
  const seen = new Set();
  const out = [];
  for (const c of connectionCandidates()) {
    if (seen.has(c.url)) continue;
    seen.add(c.url);
    out.push(c);
  }
  return out;
}

async function connectFirstWorking() {
  const candidates = uniqueCandidates();
  let lastErr = null;
  for (const { label, url } of candidates) {
    const client = new pg.Client({
      connectionString: url,
      ssl: { rejectUnauthorized: false },
      connectionTimeoutMillis: 25_000,
    });
    try {
      console.log('[db:migrate] Trying:', label);
      await client.connect();
      await client.query('SET statement_timeout TO 0');
      console.log('[db:migrate] Connected via:', label);
      return { client, label };
    } catch (e) {
      lastErr = e;
      console.error('[db:migrate]   →', e instanceof Error ? e.message : e);
      try {
        await client.end();
      } catch {
        /* noop */
      }
    }
  }
  console.error('\n[db:migrate] Could not connect with any URL.');
  if (lastErr) console.error('[db:migrate] Last error:', lastErr instanceof Error ? lastErr.message : lastErr);
  console.error('\nNext steps:');
  console.error('  1) In Supabase Dashboard → Project Settings → Database, copy the "Session pooler" URI');
  console.error('     and set SUPABASE_POSTGRES_URL in .env.local, then: npm run db:migrate');
  console.error('  2) Set SUPABASE_AWS_REGION to your region (Settings → Infrastructure) to retry pooler automatically.');
  console.error('  3) SQL Editor → paste all of supabase/bundle_all_migrations.sql → Run (empty project only).');
  process.exit(1);
}

async function main() {
  const files = (await readdir(migrationsDir))
    .filter(( f ) => f.endsWith('.sql'))
    .sort();

  if (files.length === 0) {
    console.error('[db:migrate] No .sql files in', migrationsDir);
    process.exit(1);
  }

  const { client } = await connectFirstWorking();

  try {
    for (const file of files) {
      const path = join(migrationsDir, file);
      const sql = await readFile(path, 'utf8');
      console.log('[db:migrate] Applying', file, '...');
      try {
        await client.query(sql);
      } catch (e) {
        console.error('[db:migrate] FAILED in', file);
        console.error(e instanceof Error ? e.message : e);
        process.exit(1);
      }
    }
    console.log('[db:migrate] Done. Applied', files.length, 'migration file(s).');
  } finally {
    await client.end().catch(() => {});
  }
}

main();
