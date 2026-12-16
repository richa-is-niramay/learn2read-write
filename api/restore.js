// POST /api/restore — a phone opens the teacher's one-time restore link (#c=CODE) and gets that
// learner's progress back. A new secret token is made for the new phone; the old phone's token stops
// working, so a lost phone can no longer change this learner's data.
import { json, readJson, isCode, takeRestoreCode, updateLearner, newToken, sha256, publicView } from './_lib.js';

export async function POST(request) {
  const b = await readJson(request);
  if (!b || !isCode(b.code)) return json(400, { error: 'bad request' });
  const id = await takeRestoreCode(b.code);
  if (!id) return json(404, { error: 'code not found or used' });
  const tok = newToken();
  const out = await updateLearner(id, async rec => {
    if (!rec) return { response: json(404, { error: 'learner not found' }) };
    rec.th = sha256(tok); rec.updated = Date.now();
    rec.ev = [...(rec.ev || []), [Math.floor(Date.now() / 1000), 'n']].slice(-4000); // "restored on a new phone"
    return { rec };
  });
  if (out.response) return out.response;
  return json(200, { ok: true, id, tok, ...publicView(out.rec) });
}
