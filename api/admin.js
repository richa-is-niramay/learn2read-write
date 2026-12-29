// /api/admin — the teacher's dashboard. Every call needs a signed-in browser (pass cookie) or the
// ADMIN_KEY (set on Vercel) in the X-Admin-Key header.
//   POST {op:'login', remember} with the key in X-Admin-Key: sets the pass cookie | {op:'logout'} clears it
//   GET  ?op=list               all learners, with the last 30 days of learning events
//   GET  ?op=learner&id=...     one learner with all kept events
//   GET  ?op=stats              nameless totals from all phones (hidden until STATS_MIN_PHONES phones)
//   GET  ?op=trash              deleted learners still restorable (removed for good after TRASH_DAYS)
//   POST {op:'rename', id, name} | {op:'hide', id, hidden} | {op:'restore', id} (new-phone link)
//        {op:'delete', id}   asks for deletion (waits for approval) | {op:'approve', id} approves it (to trash)
//        {op:'keep', id}     turns a request down | {op:'untrash', id} brings a learner back from the trash
// Nothing is ever deleted without an approval here. Approved deletions leave the trash after TRASH_DAYS. (If
// DELETE_WAIT_DAYS is set, unanswered requests are approved after that many days; it is off by the owner's choice.)
import {
  json, readJson, isAdmin, hasAdminKey, passCookie, clearPassCookie, isId, cleanName, listLearnerPaths, readPath, idFromPath, readLearner, readHistory,
  updateLearner, newCode, saveRestoreCode, readStats, STATS_MIN_PHONES, requestDelete, cancelDelete, approveDelete,
  restoreFromTrash, listTrash, resultsCode, INACTIVE_REQUEST_DAYS, DELETE_WAIT_DAYS, TRASH_DAYS, ANSWER_DAYS
} from './_lib.js';

const view = (rec, sinceS) => {
  const { th, ...rest } = rec; // the token hash never leaves the server
  return { ...rest, code: resultsCode(rec.id), ev: sinceS ? (rec.ev || []).filter(e => e[0] >= sinceS) : (rec.ev || []) };
};
const deny = () => json(401, { error: 'key needed' });
const withCookie = cookie => { const r = json(200, { ok: true }); r.headers.append('Set-Cookie', cookie); return r; };

export async function GET(request) {
  if (!isAdmin(request)) return deny();
  const u = new URL(request.url), op = u.searchParams.get('op');
  if (op === 'list') {
    const paths = await listLearnerPaths(), sinceS = Math.floor(Date.now() / 1000) - 30 * 86400;
    const idle = Date.now() - INACTIVE_REQUEST_DAYS * 86400e3, out = [];
    const due = DELETE_WAIT_DAYS ? Date.now() - DELETE_WAIT_DAYS * 86400e3 : -Infinity;
    // A few at a time, to stay well inside the storage service's rate limits.
    for (let i = 0; i < paths.length; i += 8) {
      const recs = await Promise.all(paths.slice(i, i + 8).map(p => readPath(p.pathname).catch(() => null)));
      for (const [j, r] of recs.entries()) {
        if (!r) continue;
        const id = idFromPath(paths[i + j].pathname);
        if (r.data.delReq && r.data.delReq.at < due) { await approveDelete(id, 'auto'); continue; } // unanswered too long
        if (!r.data.delReq && (r.data.updated || r.data.created || 0) < idle) { const u = await requestDelete(id, 'idle'); if (!u.response) r.data = u.rec; }
        out.push(view(r.data, sinceS));
      }
    }
    return json(200, { learners: out, now: Date.now(), waitDays: DELETE_WAIT_DAYS, answerDays: ANSWER_DAYS, trashDays: TRASH_DAYS });
  }
  if (op === 'learner') {
    const id = u.searchParams.get('id');
    if (!isId(id)) return json(400, { error: 'bad id' });
    const r = await readLearner(id);
    if (!r) return json(404, { error: 'not found' });
    const older = await readHistory(r.data); // the whole history, oldest first
    return json(200, { learner: { ...view(r.data), ev: [...older, ...(r.data.ev || [])] }, waitDays: DELETE_WAIT_DAYS });
  }
  if (op === 'trash') return json(200, { trash: await listTrash(), trashDays: TRASH_DAYS });
  if (op === 'stats') {
    const t = await readStats();
    // With only a few phones, totals could point to one person, so they stay hidden until enough phones report.
    if (t.phones < STATS_MIN_PHONES) return json(200, { ready: false, phones: t.phones, min: STATS_MIN_PHONES });
    return json(200, { ready: true, min: STATS_MIN_PHONES, ...t });
  }
  return json(400, { error: 'unknown op' });
}

export async function POST(request) {
  const b = await readJson(request); // also refuses calls from other sites
  if (b?.op === 'logout') return withCookie(clearPassCookie());
  if (b?.op === 'login') return hasAdminKey(request) ? withCookie(passCookie(b.remember === true)) : deny();
  if (!isAdmin(request)) return deny();
  if (!b || !isId(b.id)) return json(400, { error: 'bad request' });
  if (b.op === 'delete') { const o = await requestDelete(b.id, 'teacher'); return o.response || json(200, { ok: true }); }
  if (b.op === 'keep') { const o = await cancelDelete(b.id); return o.response || json(200, { ok: true }); }
  if (b.op === 'approve') return (await approveDelete(b.id, 'approved')) ? json(200, { ok: true }) : json(404, { error: 'not found' });
  if (b.op === 'untrash') return (await restoreFromTrash(b.id)) ? json(200, { ok: true }) : json(404, { error: 'not found' });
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
