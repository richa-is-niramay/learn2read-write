// POST /api/forget — the learner said "no" to sharing after saying "yes" before (or asked to be
// deleted): their copy on the server is deleted. Progress stays on the phone.
import { json, readJson, isId, isTok, readLearner, sha256, sameSecret, deleteLearner } from './_lib.js';

export async function POST(request) {
  const b = await readJson(request);
  if (!b || !isId(b.id) || !isTok(b.tok)) return json(400, { error: 'bad request' });
  const cur = await readLearner(b.id);
  if (cur && !sameSecret(cur.data.th, sha256(b.tok))) return json(401, { error: 'not allowed' });
  await deleteLearner(b.id);
  return json(200, { ok: true });
}
