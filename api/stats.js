// POST /api/stats — nameless totals from every phone: lessons finished, where lessons are left, skip-ahead
// checks and app errors. The body has no id, name, time or device details, and nothing is stored per request:
// each call only adds to the totals in <env>/stats/totals.json. Sent from every phone, including where the
// learner answered "no" to sharing (see js/app.js). The dashboard shows the totals only once STATS_MIN_PHONES phones report.
import { json, readJson, cleanStats, updateStats } from './_lib.js';

export async function POST(request) {
  const b = await readJson(request);
  if (!b || !Array.isArray(b.s)) { console.log(JSON.stringify({ route: 'stats', status: 400 })); return json(400, { error: 'bad request' }); }
  const items = cleanStats(b.s);
  console.log(JSON.stringify({ route: 'stats', status: 200, items: items.length }));
  if (!items.length) return json(200, { ok: true });
  return (await updateStats(items)) ? json(200, { ok: true }) : json(409, { error: 'busy' });
}
