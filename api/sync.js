// POST /api/sync — a learner's phone sends its progress and recent learning events, and gets the
// merged progress back. Called quietly in the background only after the learner agreed to it.
// The first call creates the learner; later calls must carry the same secret token.
import {
  json, readJson, isId, isTok, sha256, sameSecret, cleanProg, mergeProg, cleanName, cleanEvents,
  updateLearner, isGone, publicView, archiveOld
} from './_lib.js';

export async function POST(request) {
  const b = await readJson(request);
  if (!b || !isId(b.id) || !isTok(b.tok)) { console.log(JSON.stringify({ route: 'sync', status: 400, why: b ? 'fields' : 'body' })); return json(400, { error: 'bad request' }); }
  const nowS = Math.floor(Date.now() / 1000);
  const prog = cleanProg(b.prog), events = cleanEvents(b.ev, nowS);
  const name = cleanName(b.name), nameAt = Number.isInteger(b.nameAt) && b.nameAt > 0 ? Math.min(b.nameAt, Date.now()) : 0;
  const pic = Number.isInteger(b.pic) && b.pic >= 0 && b.pic < 12 ? b.pic : 0;
  const app = typeof b.app === 'string' ? b.app.replace(/[^\w.-]/g, '').slice(0, 20) : '';

  const out = await updateLearner(b.id, async rec => {
    if (!rec) {
      // New learner. A learner who asked to be deleted cannot be brought back by an old phone.
      if (await isGone(b.id)) return { response: json(410, { error: 'deleted' }) };
      rec = { v: 1, id: b.id, th: sha256(b.tok), created: Date.now(), name: '', nameAt: 0, pic, hidden: false, prog: cleanProg({}), ev: [], app: '' };
    } else if (!sameSecret(rec.th, sha256(b.tok))) {
      return { response: json(401, { error: 'not allowed' }) };
    }
    // Sending again after "no" means the learner said yes again: sharing is back on and their own request is withdrawn.
    if (rec.stopped) { delete rec.stopped; if (rec.delReq?.by === 'learner') delete rec.delReq; }
    rec.prog = mergeProg(cleanProg(rec.prog), prog);
    if (nameAt > (rec.nameAt || 0)) { rec.name = name; rec.nameAt = nameAt; rec.pic = pic; }
    // Learning history is never trimmed: the oldest events move to history files once the record grows.
    rec.ev = [...(rec.ev || []), ...events];
    await archiveOld(rec);
    rec.updated = Date.now();
    if (app) rec.app = app;
    return { rec };
  });
  // One line per upload for the runtime logs: outcome only, never ids, names or progress.
  console.log(JSON.stringify({ route: 'sync', status: out.response ? out.response.status : 200, ev: events.length, app }));
  if (out.response) return out.response;
  return json(200, { ok: true, took: events.length, ...publicView(out.rec) });
}
