// Called by the iPhone app just before an account made with Apple is deleted. It ends the person's "Sign in with Apple" link, as Apple asks.
// Secrets: APPLE_TEAM_ID, APPLE_KEY_ID, APPLE_KEY_P8 (a key with the "Sign in with Apple" capability).
import { importPKCS8, SignJWT } from 'npm:jose@5';

const CLIENT = 'com.moysiadis.pickbright', APPLE = 'https://appleid.apple.com';
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };
const reply = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  // The gateway also lets the public key through, so ask who the person is.
  const me = await fetch(Deno.env.get('SUPABASE_URL') + '/auth/v1/user', { headers: { apikey: Deno.env.get('SUPABASE_ANON_KEY')!, Authorization: req.headers.get('Authorization') || '' } });
  if (!me.ok) return reply(401, { error: 'sign in first' });
  const { code } = await req.json().catch(() => ({}));
  if (typeof code !== 'string' || !code || code.length > 2000) return reply(400, { error: 'code' });
  const team = Deno.env.get('APPLE_TEAM_ID'), kid = Deno.env.get('APPLE_KEY_ID'), p8 = Deno.env.get('APPLE_KEY_P8');
  if (!team || !kid || !p8) return reply(503, { error: 'not set up' });
  try {
    const secret = await new SignJWT({}).setProtectedHeader({ alg: 'ES256', kid }).setIssuer(team).setSubject(CLIENT).setAudience(APPLE).setIssuedAt().setExpirationTime('5m')
      .sign(await importPKCS8(p8.replace(/\\n/g, '\n').trim(), 'ES256'));
    const post = (path: string, more: Record<string, string>) => fetch(APPLE + path, { method: 'POST', body: new URLSearchParams({ client_id: CLIENT, client_secret: secret, ...more }) });
    const r = await post('/auth/token', { grant_type: 'authorization_code', code });
    const token = await r.json();
    if (!r.ok) { console.error('token', r.status, token.error); return reply(502, { error: 'apple token' }); }
    const end = await post('/auth/revoke', { token: token.refresh_token, token_type_hint: 'refresh_token' });
    if (!end.ok) { console.error('revoke', end.status); return reply(502, { error: 'apple revoke' }); }
    return reply(200, { ok: true });
  } catch (e) { console.error('apple-revoke', (e as Error).message); return reply(500, { error: 'failed' }); }
});
