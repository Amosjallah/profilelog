/**
 * Create a Supabase Auth user and set public.profiles.role to 'admin'
 * (for first-time setup when no admin exists yet).
 *
 * Usage:
 *   node --env-file=.env.local scripts/create-admin-user.mjs you@email.com "YourSecurePassword"
 *
 * Or set in .env.local (do not commit real passwords):
 *   CREATE_ADMIN_EMAIL=you@email.com
 *   CREATE_ADMIN_PASSWORD=YourSecurePassword
 *   node --env-file=.env.local scripts/create-admin-user.mjs
 *
 * Requires: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
 */

const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '');
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const emailRaw = process.argv[2] || process.env.CREATE_ADMIN_EMAIL;
const passwordRaw = process.argv[3] || process.env.CREATE_ADMIN_PASSWORD;

const email = (emailRaw || '').trim().toLowerCase();
const password = passwordRaw || '';

if (!url || !serviceRoleKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local');
  process.exit(1);
}

if (!email || !password) {
  console.error('Usage: node --env-file=.env.local scripts/create-admin-user.mjs email@example.com "password"');
  console.error('Or set CREATE_ADMIN_EMAIL and CREATE_ADMIN_PASSWORD in .env.local');
  process.exit(1);
}

if (password.length < 8) {
  console.error('Password must be at least 8 characters (Supabase default).');
  process.exit(1);
}

const authHeaders = {
  apikey: serviceRoleKey,
  Authorization: `Bearer ${serviceRoleKey}`,
  'Content-Type': 'application/json',
};

const restHeaders = {
  ...authHeaders,
  Prefer: 'return=representation',
};

async function main() {
  const createRes = await fetch(`${url}/auth/v1/admin/users`, {
    method: 'POST',
    headers: authHeaders,
    body: JSON.stringify({
      email,
      password,
      email_confirm: true,
    }),
  });

  const createBodyText = await createRes.text();
  let userId = null;

  if (createRes.ok) {
    const data = JSON.parse(createBodyText);
    userId = data.id || data.user?.id;
    console.log('Auth user created:', email);
  } else if (createRes.status === 422 || createBodyText.toLowerCase().includes('already')) {
    console.log('User may already exist; looking up auth id…');
    const listRes = await fetch(`${url}/auth/v1/admin/users`, {
      method: 'GET',
      headers: authHeaders,
    });
    if (!listRes.ok) {
      console.error('Could not list users:', await listRes.text());
      process.exit(1);
    }
    const listJson = await listRes.json();
    const users = listJson.users || listJson;
    const found = Array.isArray(users) ? users.find((u) => u.email?.toLowerCase() === email) : null;
    if (!found) {
      console.error('Create failed:', createBodyText);
      process.exit(1);
    }
    userId = found.id;
    console.log('Existing user found:', email);
  } else {
    console.error('Create user failed:', createRes.status, createBodyText);
    process.exit(1);
  }

  if (!userId) {
    console.error('Could not resolve user id.');
    process.exit(1);
  }

  const patchRes = await fetch(`${url}/rest/v1/profiles?id=eq.${userId}`, {
    method: 'PATCH',
    headers: restHeaders,
    body: JSON.stringify({ role: 'admin' }),
  });

  const patchText = await patchRes.text();
  let updated = false;

  if (patchRes.ok) {
    try {
      const rows = JSON.parse(patchText || '[]');
      updated = Array.isArray(rows) && rows.length > 0;
    } catch {
      updated = patchText.length > 2;
    }
  }

  if (updated) {
    console.log('Profile role set to admin.');
  } else {
    const ins = await fetch(`${url}/rest/v1/profiles`, {
      method: 'POST',
      headers: restHeaders,
      body: JSON.stringify({ id: userId, email, role: 'admin' }),
    });
    if (!ins.ok) {
      const insErr = await ins.text();
      if (ins.status === 409 || insErr.includes('duplicate') || insErr.includes('unique')) {
        const retry = await fetch(`${url}/rest/v1/profiles?id=eq.${userId}`, {
          method: 'PATCH',
          headers: restHeaders,
          body: JSON.stringify({ role: 'admin', email }),
        });
        if (!retry.ok) {
          console.error('Retry PATCH failed:', await retry.text());
          process.exit(1);
        }
        console.log('Profile role set to admin (after conflict).');
      } else {
        console.error('Could not insert profile:', insErr);
        process.exit(1);
      }
    } else {
      console.log('Profile row created with role admin.');
    }
  }

  console.log('');
  console.log('Done. Sign in at /admin/login with this email and password.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
