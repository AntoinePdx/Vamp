// Bibliothèque de chaque compte Vamp : un fichier JSON par utilisateur, rangé dans Netlify Blobs.
//   GET /api/library → { items, etag }
//   PUT /api/library → corps { items } ; en-tête If-Match = l'etag lu juste avant (vide s'il n'y avait encore rien).
//                      Si un autre appareil a écrit entre-temps : réponse 412, l'app relit, refusionne et renvoie.
// L'utilisateur est reconnu par son jeton Netlify Identity (en-tête « Authorization: Bearer … »),
// que l'on fait vérifier par Netlify Identity lui-même. Chacun ne lit et n'écrit que son propre fichier.
import { getStore } from '@netlify/blobs';

const MAX_BYTES = 512 * 1024;   // environ 2 000 suites
const MAX_ITEMS = 3000;

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
});

async function userOf(req) {
  const auth = req.headers.get('authorization') || '';
  if (!/^Bearer [\w.-]+$/.test(auth)) return null;
  try {
    const res = await fetch(new URL('/.netlify/identity/user', req.url), { headers: { authorization: auth } });
    if (!res.ok) return null;
    const user = await res.json();
    return user && typeof user.id === 'string' && /^[\w-]{1,64}$/.test(user.id) ? user : null;
  } catch (e) {
    return null;
  }
}

// Contrôle léger : la validation complète de chaque suite se fait dans l'app
const okItems = items => Array.isArray(items) && items.length <= MAX_ITEMS
  && items.every(x => x && typeof x === 'object' && typeof x.id === 'string' && x.id.length <= 40 && Number.isFinite(x.updated));

export default async (req) => {
  const user = await userOf(req);
  if (!user) return json({ error: 'auth' }, 401);
  const store = getStore({ name: 'vamp-library', consistency: 'strong' });
  const key = 'user/' + user.id;

  if (req.method === 'GET') {
    const got = await store.getWithMetadata(key, { type: 'json' });
    const items = got && got.data && Array.isArray(got.data.items) ? got.data.items : [];
    return json({ items, etag: got ? got.etag : '' });
  }

  if (req.method === 'PUT') {
    const text = await req.text();
    if (new TextEncoder().encode(text).length > MAX_BYTES) return json({ error: 'too big' }, 413);
    let body;
    try { body = JSON.parse(text); } catch (e) { return json({ error: 'json' }, 400); }
    if (!body || !okItems(body.items)) return json({ error: 'items' }, 400);
    const match = req.headers.get('if-match') || '';
    const res = await store.setJSON(key, { items: body.items, saved: Date.now() }, match ? { onlyIfMatch: match } : { onlyIfNew: true });
    if (!res.modified) return json({ error: 'conflict' }, 412);
    return json({ ok: true, etag: res.etag || '' });
  }

  return json({ error: 'method' }, 405);
};

export const config = { path: '/api/library' };
