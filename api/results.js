// GET /api/results — read-only learning results without names, for planning the next lessons (the owner's AI assistant
// reads this; see docs/decisions.md, 2026-12-29). Needs RESULTS_KEY (set on Vercel) in the X-Results-Key header.
// That key opens nothing else: it can't sign in to the dashboard, and this route has no way to change or delete data.
// Remove RESULTS_KEY to switch it off. Left out: names, ids, clock times, error texts, and every learner who is
// hidden, has stopped sharing, or has a deletion request waiting.
import { json, hasResultsKey, listLearnerPaths, readPath, readHistory, resultsOf } from './_lib.js';

export async function GET(request) {
  if (!hasResultsKey(request)) return json(401, { error: 'key needed' });
  const paths = await listLearnerPaths(), learners = [];
  let unread = 0;
  for (let i = 0; i < paths.length; i += 8) {
    await Promise.all(paths.slice(i, i + 8).map(async p => {
      try {
        const rec = (await readPath(p.pathname))?.data;
        if (!rec) { unread++; return; }
        if (rec.hidden || rec.stopped || rec.delReq) return;
        learners.push(resultsOf(rec, await readHistory(rec)));
      } catch { unread++; }
    }));
  }
  learners.sort((a, b) => a.code < b.code ? -1 : 1);
  console.log(JSON.stringify({ route: 'results', status: 200, learners: learners.length, unread })); // outcome only
  return json(200, { v: 1, learners, unread }); // unread: records that could not be loaded, so a gap is never silent
}
