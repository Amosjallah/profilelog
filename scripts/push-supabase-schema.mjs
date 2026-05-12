/**
 * Apply all SQL files in supabase/migrations/ to your hosted Supabase database.
 *
 * Run from project root:
 *   npm run db:push
 *
 * Requires in .env.local:
 *   NEXT_PUBLIC_SUPABASE_URL   (e.g. https://abcdxyz.supabase.co)
 *   SUPABASE_DB_PASSWORD       (unless you set SUPABASE_POSTGRES_URL / DATABASE_URL)
 *
 * If you see "hostname resolving error" / empty DNS:
 *   1. Do NOT force HTTPS DNS: leave SUPABASE_CLI_DNS unset, or set SUPABASE_CLI_DNS=native
 *   2. Or paste the full URI from Supabase → Database → Connection string → Session pooler (mode: Session)
 *      into SUPABASE_POSTGRES_URL (username is usually postgres.PROJECT_REF)
 *   3. Or set SUPABASE_USE_SESSION_POOLER=true and SUPABASE_AWS_REGION (e.g. eu-west-1) from Dashboard → Settings → Infrastructure
 *
 * Last resort: SQL Editor → paste contents of supabase/bundle_all_migrations.sql
 */

import { spawnSync } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim().replace(/\/+$/, '');
const password = process.env.SUPABASE_DB_PASSWORD;
const dbUrlOverride = (process.env.SUPABASE_POSTGRES_URL || process.env.DATABASE_URL || '').trim();
const useSessionPooler = process.env.SUPABASE_USE_SESSION_POOLER === 'true';
const awsRegion = (process.env.SUPABASE_AWS_REGION || '').trim();

if (!supabaseUrl) {
  console.error('[db:push] Missing NEXT_PUBLIC_SUPABASE_URL in environment.');
  process.exit(1);
}

if (!dbUrlOverride && !password) {
  console.error('[db:push] Set either SUPABASE_POSTGRES_URL (or DATABASE_URL) from the Supabase dashboard,');
  console.error('or set SUPABASE_DB_PASSWORD for the default db.<ref>.supabase.co connection.');
  process.exit(1);
}

let host;
try {
  host = new URL(supabaseUrl).hostname;
} catch {
  console.error('[db:push] Invalid NEXT_PUBLIC_SUPABASE_URL:', supabaseUrl);
  process.exit(1);
}

const ref = host.split('.')[0];
if (!ref || host !== `${ref}.supabase.co`) {
  console.error('[db:push] Expected hostname like <project-ref>.supabase.co, got:', host);
  process.exit(1);
}

let dbUrl = dbUrlOverride;
let source = 'SUPABASE_POSTGRES_URL / DATABASE_URL';

if (!dbUrl && useSessionPooler && awsRegion) {
  const user = `postgres.${ref}`;
  const pass = encodeURIComponent(password ?? '');
  dbUrl = `postgresql://${user}:${pass}@aws-0-${awsRegion}.pooler.supabase.com:5432/postgres`;
  source = 'Session pooler (aws-0-<region>.pooler.supabase.com)';
}

if (!dbUrl) {
  dbUrl = `postgresql://postgres:${encodeURIComponent(password ?? '')}@db.${ref}.supabase.co:5432/postgres`;
  source = 'Direct db.<ref>.supabase.co';
}

console.log('[db:push] Project ref:', ref);
console.log('[db:push] Connection:', source);

const cliDns = (process.env.SUPABASE_CLI_DNS || '').trim().toLowerCase();
const args = ['supabase', 'db', 'push', '--db-url', dbUrl, '--yes'];
if (cliDns === 'https' || cliDns === 'native') {
  args.push('--dns-resolver', cliDns);
}

console.log('[db:push] Running: npx supabase db push --db-url <hidden> --yes' + (cliDns ? ` --dns-resolver ${cliDns}` : ''));

const result = spawnSync('npx', args, {
  cwd: root,
  stdio: 'inherit',
  shell: true,
});

process.exit(result.status === null ? 1 : result.status);
