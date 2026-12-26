// POST /api/forget — the learner said "no" to sharing after saying "yes" before. Nothing is deleted here: the server
// copy is marked "sharing stopped" with a deletion request that waits for the owner's approval on the dashboard
// (approved by itself after DELETE_WAIT_DAYS, see _lib.js). The phone keeps everything and sends nothing more.
// Saying yes again on the same phone continues the same record and withdraws the request.
import { json, readJson, isId, isTok, readLearner, sha256, sameSecret, requestDelete } from './_lib.js';

export async function POST(request) {
  const b = await readJson(request);
  if (!b || !isId(b.id) || !isTok(b.tok)) return json(400, { error: 'bad request' });
  const cur = await readLearner(b.id);
  if (!cur) return json(200, { ok: true }); // nothing stored (or already removed)
  if (!sameSecret(cur.data.th, sha256(b.tok))) return json(401, { error: 'not allowed' });
  const out = await requestDelete(b.id, 'learner');
  console.log(JSON.stringify({ route: 'forget', status: out.response ? out.response.status : 200 })); // outcome only
  return out.response || json(200, { ok: true });
}
