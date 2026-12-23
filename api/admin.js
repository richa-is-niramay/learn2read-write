// /api/admin — the teacher's dashboard. Every call needs the ADMIN_KEY (set on Vercel) in the X-Admin-Key header.
//   GET  ?op=list               all learners, with the last 30 days of learning events
//   GET  ?op=learner&id=...     one learner with all kept events
//   GET  ?op=stats              nameless totals from all phones (hidden until STATS_MIN_PHONES phones)
//   POST {op:'rename', id, name} | {op:'hide', id, hidden} | {op:'delete', id} | {op:'restore', id}
import {
  json, readJson, isAdmin, isId, cleanName, listLearnerPaths, readPath, idFromPath, readLearner,
  updateLearner, deleteLearner, newCode, saveRestoreCode, INACTIVE_DELETE_DAYS, readStats, STATS_MIN_PHONES
} from './_lib.js';

const view = (rec, sinceS) => {
  const { th, ...rest } = rec; // the token hash never leaves the server
  return { ...rest, ev: sinceS ? (rec.ev || []).filter(e => e[0] >= sinceS) : (rec.ev || []) };
};
const deny = () => json(401, { error: 'key needed' });

export async function GET(request) {
  if (!isAdmin(request)) return deny();
  const u = new URL(request.url), op = u.searchParams.get('op');
  if (op === 'list') {
    const paths = await listLearnerPaths(), sinceS = Math.floor(Date.now() / 1000) - 30 * 86400;
    const cutoff = Date.now() - INACTIVE_DELETE_DAYS * 86400e3, out = [];
    // A few at a time, to stay well inside the storage service's rate limits.
    for (let i = 0; i < paths.length; i += 8) {
      const recs = await Promise.all(paths.slice(i, i + 8).map(p => readPath(p.pathname).catch(() => null)));
      for (const [j, r] of recs.entries()) {
        if (!r) continue;
        if ((r.data.updated || r.data.created || 0) < cutoff) { await deleteLearner(idFromPath(paths[i + j].pathname)); continue; } // retention limit
        out.push(view(r.data, sinceS));
      }
    }
    return json(200, { learners: out, now: Date.now() });
  }
  if (op === 'learner') {
    const id = u.searchParams.get('id');
    if (!isId(id)) return json(400, { error: 'bad id' });
    const r = await readLearner(id);
    return r ? json(200, { learner: view(r.data) }) : json(404, { error: 'not found' });
  }
  if (op === 'stats') {
    const t = await readStats();
    // With only a few phones, totals could point to one person, so they stay hidden until enough phones report.
    if (t.phones < STATS_MIN_PHONES) return json(200, { ready: false, phones: t.phones, min: STATS_MIN_PHONES });
    return json(200, { ready: true, min: STATS_MIN_PHONES, ...t });
  }
  return json(400, { error: 'unknown op' });
}

export async function POST(request) {
  if (!isAdmin(request)) return deny();
  const b = await readJson(request);
  if (!b || !isId(b.id)) return json(400, { error: 'bad request' });
  if (b.op === 'delete') { await deleteLearner(b.id); return json(200, { ok: true }); }
  if (b.op === 'restore') {
    if (!(await readLearner(b.id))) return json(404, { error: 'not found' });
    const code = newCode();
    await saveRestoreCode(code, b.id);
    return json(200, { ok: true, code, link: `${new URL(request.url).origin}/#c=${code}` });
  }
  if (b.op === 'rename' || b.op === 'hide') {
    const out = await updateLearner(b.id, async rec => {
      if (!rec) return { response: json(404, { error: 'not found' }) };
      if (b.op === 'rename') { rec.name = cleanName(b.name); rec.nameAt = Date.now(); }
      else rec.hidden = b.hidden === true;
      return { rec };
    });
    return out.response || json(200, { ok: true });
  }
  return json(400, { error: 'unknown op' });
}
