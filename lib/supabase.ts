import { createBrowserClient } from '@supabase/ssr';
import type { Database } from '@/types/supabase';
import type { SupabaseClient } from '@supabase/supabase-js';

declare global {
    interface Window {
        __PL_SUPABASE__?: { url?: string; anon?: string };
    }
}

function readSupabaseEnv() {
    const fromProcess = {
        supabaseUrl: (process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').trim(),
        supabaseKey: (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '').trim(),
    };

    if (typeof window === 'undefined') {
        return fromProcess;
    }

    const w = window.__PL_SUPABASE__;
    const fromBootUrl = (w?.url ?? '').trim();
    const fromBootKey = (w?.anon ?? '').trim();

    let fromMetaUrl = '';
    let fromMetaKey = '';
    try {
        fromMetaUrl = (document.querySelector('meta[name="pl-supabase-url"]')?.getAttribute('content') ?? '').trim();
        fromMetaKey = (document.querySelector('meta[name="pl-supabase-anon"]')?.getAttribute('content') ?? '').trim();
    } catch {
        /* ignore */
    }

    const supabaseUrl = fromBootUrl || fromMetaUrl || fromProcess.supabaseUrl;
    const supabaseKey = fromBootKey || fromMetaKey || fromProcess.supabaseKey;

    return { supabaseUrl, supabaseKey };
}

function missingEnvMessage(): string {
    const hint =
        process.env.NODE_ENV === 'production'
            ? 'NEXT_PUBLIC_* variables are embedded at build time. Set them in .env.local (or your host), then run `npm run build` again before `npm start`.'
            : 'Create or fix `.env.local` in the project root, then stop the dev server, delete the `.next` folder, and run `npm run dev:clean`. This app serves on port 3008 by default — use http://localhost:3008.';
    return `Missing Supabase environment variables (NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY).\n${hint}\nSupabase → Project Settings → API.`;
}

let _browserClient: SupabaseClient<Database> | undefined;

/** Lazily creates the browser client so importing this module never throws (avoids blank “Application error” screens). */
export function getSupabaseBrowserClient(): SupabaseClient<Database> {
    const { supabaseUrl, supabaseKey } = readSupabaseEnv();
    if (!supabaseUrl || !supabaseKey) {
        throw new Error(missingEnvMessage());
    }
    if (!_browserClient) {
        _browserClient = createBrowserClient<Database>(supabaseUrl, supabaseKey);
    }
    return _browserClient;
}

/** True when the app can talk to Supabase from the browser bundle. */
export function isSupabaseBrowserConfigured(): boolean {
    const { supabaseUrl, supabaseKey } = readSupabaseEnv();
    return Boolean(supabaseUrl && supabaseKey);
}

/**
 * Browser-side Supabase client (lazy). Prefer `getSupabaseBrowserClient()` in new code.
 * Legacy: `import { supabase } from '@/lib/supabase'` — property access delegates to the real client.
 */
export const supabase = new Proxy({} as SupabaseClient<Database>, {
    get(_target, prop, receiver) {
        const client = getSupabaseBrowserClient();
        const value = Reflect.get(client as object, prop, receiver);
        if (typeof value === 'function') {
            return value.bind(client);
        }
        return value;
    },
});
