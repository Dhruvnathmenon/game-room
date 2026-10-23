import type { Config } from '@netlify/functions';

// Free Supabase projects pause after 7 days without API traffic. This pings the REST API every 2 days.
export default async () => {
  const url = Netlify.env.get('VITE_SUPABASE_URL');
  const key = Netlify.env.get('VITE_SUPABASE_ANON_KEY');
  if (!url || !key) {
    console.error('keepalive: missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY');
    return;
  }
  const res = await fetch(`${url}/rest/v1/decks?select=id&limit=1`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` }
  });
  console.log(`keepalive: Supabase responded ${res.status}`);
};

// 06:00 UTC (11:30 IST) every 2nd day.
export const config: Config = { schedule: '0 6 */2 * *' };
