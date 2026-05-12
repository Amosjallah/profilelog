/**
 * Remove the Next.js cache so env and config are picked up fresh.
 * Run: node scripts/clean-next.mjs   or   npm run dev:clean
 */
import { rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', '.next');
if (existsSync(dir)) {
  rmSync(dir, { recursive: true, force: true });
  console.log('Removed .next');
} else {
  console.log('No .next folder to remove');
}
