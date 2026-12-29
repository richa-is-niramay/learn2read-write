// Shared helpers for the three small server functions (sync, restore, admin).
// Files starting with "_" in /api are not served as routes by Vercel.
//
// Storage: one private Vercel Blob store in Mumbai (bom1). Nothing here is public:
// every read and write goes through these functions with the store's own token.
//   <env>/learners/<id>.json   one learner: token hash, name, progress, recent learning events
//   <env>/restore/<hash>.json  one-time restore code made by the teacher, deleted on use, expires in 7 days
//   <env>/gone/<id>            marker that a learner asked to be deleted, so an old phone cannot re-create them
//   <env>/stats/totals.json    nameless totals from all phones (no id, no name, nothing per request); see api/stats.js
// <env> is "prod" on the live site and "preview" elsewhere, so tests never mix with real learners.
import { get, head, put, del, list, BlobPreconditionFailedError, BlobNotFoundError } from '@vercel/blob';
import { createHash, createHmac, timingSafeEqual, randomBytes } from 'node:crypto';

export const ENV = process.env.VERCEL_ENV === 'production' ? 'prod' : 'preview';
const LEARNER = id => `${ENV}/learners/${id}.json`;
const RESTORE = h => `${ENV}/restore/${h}.json`;
const GONE = id => `${ENV}/gone/${id}`;
const STATS = `${ENV}/stats/totals.json`;
const HIST = (id, name) => `${ENV}/history/${id}/${name}.json`;
const TRASH = id => `${ENV}/trash/${id}.json`;

export const MAX_BODY = 48 * 1024;      // a sync with 300 events is about 10 KB
export const MAX_EVENTS_IN = 300;       // per request
// Learning history is never trimmed. The record keeps the newest events; older ones move, 1,000 at a time, to
// history files beside it, so uploads and the dashboard list stay small and fast.
export const RECENT_EVENTS = 4000;
export const ARCHIVE_CHUNK = 1000;
export const EVENT_MIN_S = Date.UTC(2026, 10, 1) / 1000; // nothing can be older than the app (sanity check only)
// Nothing is deleted without the owner's approval. Deletion requests (learner said "no" after "yes", teacher's
// Delete button, 2 years without use) wait on the dashboard. The owner chose (2026-12-26) that requests never expire
// (DELETE_WAIT_DAYS = null); the dashboard marks a request overdue after ANSWER_DAYS, the time DPDP Rules 2025 give
// to act on an erasure request. Set DELETE_WAIT_DAYS to a number of days to approve unanswered requests by themselves.
// Approved deletions sit in a trash for TRASH_DAYS, restorable from the dashboard, and are then removed for good.
export const DELETE_WAIT_DAYS = null;
export const ANSWER_DAYS = 90;
export const TRASH_DAYS = 30;
export const INACTIVE_REQUEST_DAYS = 730;

// ---- HTTP ----
const SEC_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex'
};
export const json = (status, body) => new Response(JSON.stringify(body), { status, headers: SEC_HEADERS });

// Reads a JSON body with a hard size limit. Returns null for anything unexpected.
export async function readJson(request) {
  if (!/^application\/json\b/i.test(request.headers.get('content-type') || '')) return null;
  // Same-origin only: the app and the dashboard live on this site. Browsers always send Origin on POST.
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return null;
  const len = Number(request.headers.get('content-length') || 0);
  if (len > MAX_BODY) return null;
  const reader = request.body?.getReader();
  if (!reader) return null;
  const chunks = []; let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > MAX_BODY) { reader.cancel().catch(() => {}); return null; }
    chunks.push(value);
  }
  try {
    const v = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    return v && typeof v === 'object' && !Array.isArray(v) ? v : null;
  } catch { return null; }
}

// ---- ids, secrets ----
export const isId = s => typeof s === 'string' && /^[A-Za-z0-9_-]{22}$/.test(s);    // 16 random bytes, base64url
export const isTok = s => typeof s === 'string' && /^[A-Za-z0-9_-]{43}$/.test(s);   // 32 random bytes, base64url
export const sha256 = s => createHash('sha256').update(String(s)).digest('base64url');
export const sameSecret = (a, b) => {
  const x = createHash('sha256').update(String(a)).digest(), y = createHash('sha256').update(String(b)).digest();
  return timingSafeEqual(x, y);
};
export const newToken = () => randomBytes(32).toString('base64url');
// Restore code: 10 characters with no look-alikes (no 0/O, 1/I/L), about 50 bits, single use, 7 days.
const CODE_ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export const newCode = () => { const b = randomBytes(10); let s = ''; for (const x of b) s += CODE_ABC[x % CODE_ABC.length]; return s; };
export const isCode = s => typeof s === 'string' && /^[A-Z2-9]{10}$/.test(s);

// ---- learner data checks: everything from a phone is checked, never trusted ----
const int = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
const MAXL = 64; // lessons
const MAXC = 500; // read-and-reveal cards (js/cards.js)
export function cleanProg(s) {
  const p = { stars: 0, at: [], max: [], fin: [], day: { last: 0, streak: 0, total: 0 }, rd: [] };
  if (!s || typeof s !== 'object') return p;
  if (int(s.stars, 0, 1e6)) p.stars = s.stars;
  const arr = (a, ok) => Array.isArray(a) ? a.slice(0, MAXL).map(ok) : [];
  p.at = arr(s.at, v => int(v, 0, 10000) ? v : 0);
  p.max = arr(s.max, v => int(v, 0, 10000) ? v : 0);
  p.fin = arr(s.fin, v => v === true);
  if (Array.isArray(s.rd)) p.rd = s.rd.slice(0, MAXC).map(v => int(v, 0, 1000) ? v : 0); // times each card was read
  const d = s.day;
  if (d && int(d.last, 20200101, 29991231) && int(d.streak, 0, 1e5) && int(d.total, 0, 1e5)) p.day = { last: d.last, streak: d.streak, total: d.total };
  return p;
}
// Keeps the furthest progress of each lesson from both sides, so merging can never lose anything.
export function mergeProg(a, b) {
  const n = Math.max(a.max.length, b.max.length, a.fin.length, b.fin.length), out = cleanProg({});
  for (let i = 0; i < n; i++) {
    const am = a.max[i] || 0, bm = b.max[i] || 0;
    if (bm > am) { out.max[i] = bm; out.at[i] = b.at[i] || 0; } else { out.max[i] = am; out.at[i] = a.at[i] || 0; }
    out.fin[i] = a.fin[i] === true || b.fin[i] === true;
  }
  for (let i = 0; i < Math.max(a.rd.length, b.rd.length); i++) out.rd[i] = Math.max(a.rd[i] || 0, b.rd[i] || 0);
  out.stars = Math.max(a.stars, b.stars);
  const x = a.day, y = b.day;
  out.day = { last: Math.max(x.last, y.last), streak: x.last === y.last ? Math.max(x.streak, y.streak) : (x.last > y.last ? x : y).streak, total: Math.max(x.total, y.total) };
  return out;
}
export const cleanName = s => typeof s === 'string'
  ? s.normalize('NFC').replace(/[\u0000-\u001f\u007f<>"'`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, 30)
  : '';

// Learning events, kept small: [unixSeconds, type, ...small numbers] or, for errors, [t, 'e', text].
// No free text except app error messages (cut to 160 characters).
const EV_NUM_ARGS = { o: 3, ls: 2, cs: 1, a: 5, le: 1, pe: 1, ce: 3, q: 3, h: 2, i: 2, bg: 2, sw: 0, n: 0, sf: 3, cr: 3, cf: 1, m: 4, mf: 2 };
export function cleanEvents(list, nowS) {
  if (!Array.isArray(list)) return [];
  const out = [];
  for (const e of list.slice(0, MAX_EVENTS_IN)) {
    if (!Array.isArray(e) || e.length < 2) continue;
    const [t, k] = e;
    if (!int(t, EVENT_MIN_S, nowS + 86400)) continue;
    if (k === 'e') { if (typeof e[2] === 'string') out.push([t, 'e', e[2].replace(/[\u0000-\u001f\u007f]/g, ' ').slice(0, 160)]); continue; }
    const nArgs = EV_NUM_ARGS[k];
    if (nArgs === undefined) continue;
    const args = e.slice(2, 2 + nArgs);
    if (args.length !== nArgs || !args.every(v => int(v, 0, 1e7))) continue;
    out.push([t, k, ...args]);
  }
  return out;
}

// ---- storage ----
// Asks for the stored bytes as they are (no compression): a compressed answer carries a weak ETag (W/"..."), which never
// matches on a conditional write, so every update to a record big enough to be compressed failed with 409 "busy".
async function readBlob(pathname) {
  const r = await get(pathname, { access: 'private', useCache: false, headers: { 'accept-encoding': 'identity' } });
  if (!r || r.statusCode !== 200) return null;
  const text = await new Response(r.stream).text();
  try { return { data: JSON.parse(text), etag: (r.blob.etag || '').replace(/^W\//, '') }; } catch { return null; }
}
// For read-change-write: takes the ETag from the Blob API (head), not from the download, then reads the content. If the
// blob changes in between, the content is newer than the ETag, so the conditional write fails and is retried: nothing a
// concurrent save added can be overwritten.
async function readForWrite(pathname) {
  let etag = null;
  try { etag = (await head(pathname)).etag || null; }
  catch (e) { if (!(e instanceof BlobNotFoundError) && !/not.?found|does not exist/i.test(String(e?.message))) throw e; }
  const r = await readBlob(pathname);
  if (!r) return null;
  return { data: r.data, etag: etag || r.etag };
}
const writeBlob = (pathname, data, opts = {}) => put(pathname, JSON.stringify(data), {
  access: 'private', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true, cacheControlMaxAge: 60, ...opts
});

export const readLearner = id => readBlob(LEARNER(id));
export const writeLearner = (rec, etag) => writeBlob(LEARNER(rec.id), rec, etag ? { ifMatch: etag } : { allowOverwrite: false });
export const isGone = async id => !!(await readBlob(GONE(id)));

// ---- history files: older events of one learner ----
// Moves the oldest events past RECENT_EVENTS into a history file. The file name comes from its content, so a retried
// save writes the same file again instead of a second copy.
export async function archiveOld(rec) {
  while ((rec.ev || []).length > RECENT_EVENTS + ARCHIVE_CHUNK) {
    const chunk = rec.ev.slice(0, ARCHIVE_CHUNK);
    const name = `${chunk[0][0]}-${sha256(JSON.stringify(chunk)).slice(0, 12)}`;
    await writeBlob(HIST(rec.id, name), chunk);
    rec.hist = [...new Set([...(rec.hist || []), name])];
    rec.ev = rec.ev.slice(ARCHIVE_CHUNK);
  }
  return rec;
}
export async function readHistory(rec) {
  const out = [];
  for (const name of rec.hist || []) { const r = await readBlob(HIST(rec.id, name)); if (Array.isArray(r?.data)) out.push(...r.data); }
  return out;
}

// ---- deletion: request, approve (to trash), restore, purge ----
export async function requestDelete(id, by) {
  return updateLearner(id, async rec => {
    if (!rec) return { response: json(404, { error: 'not found' }) };
    if (by === 'learner') rec.stopped = Date.now();          // sharing stopped: the phone sends nothing more
    if (!rec.delReq) rec.delReq = { at: Date.now(), by };   // the first request keeps its date
    return { rec };
  });
}
export async function cancelDelete(id) {
  return updateLearner(id, async rec => {
    if (!rec) return { response: json(404, { error: 'not found' }) };
    delete rec.delReq;
    return { rec };
  });
}
// Moves everything about the learner to the trash, and marks the id so an old phone can't bring the record back.
export async function approveDelete(id, how) {
  const cur = await readLearner(id);
  if (!cur) return false;
  const hist = await readHistory(cur.data);
  await writeBlob(TRASH(id), { rec: { ...cur.data, hist: undefined }, histEv: hist, trashedAt: Date.now(), how });
  await put(GONE(id), '{}', { access: 'private', contentType: 'application/json', allowOverwrite: true, addRandomSuffix: false });
  try { await del([LEARNER(id), ...(cur.data.hist || []).map(n => HIST(id, n))]); } catch {}
  return true;
}
export async function restoreFromTrash(id) {
  const t = await readBlob(TRASH(id));
  if (!t) return false;
  const rec = { ...t.data.rec };
  delete rec.delReq; delete rec.hist;
  rec.ev = [...(t.data.histEv || []), ...(rec.ev || [])];
  await archiveOld(rec);
  await writeLearner(rec, null);
  try { await del([GONE(id), TRASH(id)]); } catch {}
  return true;
}
export async function listTrash() {
  const out = []; let cursor;
  do {
    const r = await list({ prefix: `${ENV}/trash/`, cursor, limit: 1000 });
    out.push(...r.blobs.map(b => b.pathname));
    cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor);
  const items = [];
  for (const p of out) {
    const r = await readBlob(p);
    if (!r) continue;
    const id = idFromPath(p);
    // Removed for good once the trash time is over.
    if (r.data.trashedAt < Date.now() - TRASH_DAYS * 86400e3) { try { await del(p); } catch {} continue; }
    items.push({ id, name: r.data.rec?.name || '', trashedAt: r.data.trashedAt, how: r.data.how, by: r.data.rec?.delReq?.by || '' });
  }
  return items;
}
// Read-modify-write with optimistic locking: if two writes race, the loser reads again and retries.
export async function updateLearner(id, fn) {
  let lastWeak = null;
  for (let tries = 0; tries < 3; tries++) {
    const cur = await readForWrite(LEARNER(id));
    if (cur) lastWeak = /^W\//.test(cur.etag || '');
    const next = await fn(cur ? cur.data : null);
    if (!next || next.response) return next;
    try { await writeLearner(next.rec, cur?.etag); return next; }
    catch (e) { if (!(e instanceof BlobPreconditionFailedError) && !/precondition|already exists/i.test(String(e?.message))) throw e; }
  }
  // Never save without the check: that could overwrite events another upload just added. The phone keeps its queue
  // and tries again later.
  console.log(JSON.stringify({ route: 'update', status: 409, weakEtag: lastWeak })); // outcome only, no ids
  return { response: json(409, { error: 'busy' }) };
}
export async function listLearnerPaths() {
  const out = []; let cursor;
  do {
    const r = await list({ prefix: `${ENV}/learners/`, cursor, limit: 1000 });
    out.push(...r.blobs.map(b => ({ pathname: b.pathname, uploadedAt: b.uploadedAt })));
    cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor);
  return out;
}
export const readPath = p => readBlob(p);
export const idFromPath = p => p.slice(p.lastIndexOf('/') + 1, -5);

export async function saveRestoreCode(code, id) {
  await writeBlob(RESTORE(sha256(code)), { id, exp: Date.now() + 7 * 86400e3 }, { ttlDays: 7 });
}
// Single use: the code is deleted as soon as it is read.
export async function takeRestoreCode(code) {
  const path = RESTORE(sha256(code));
  const r = await readBlob(path);
  if (!r) return null;
  try { await del(path); } catch {}
  return r.data && r.data.exp > Date.now() && isId(r.data.id) ? r.data.id : null;
}

// Teacher-only routes: the key lives in the ADMIN_KEY environment variable on Vercel.
export function hasAdminKey(request) {
  const key = process.env.ADMIN_KEY || '';
  // Own header, not Authorization, so it never clashes with the host's login on preview links.
  const given = (request.headers.get('x-admin-key') || '').trim();
  return key.length >= 20 && given.length > 0 && given.length <= 200 && sameSecret(given, key);
}
// Signed-in browsers hold a pass in a cookie instead of the key: an expiry time signed with ADMIN_KEY. Page scripts
// cannot read it (HttpOnly), other sites cannot use it (SameSite=Strict), and it is only ever sent to /api/admin.
// Nothing is stored on the server: changing ADMIN_KEY signs every browser out at once.
export const PASS_DAYS = 30;             // "keep me signed in"
const PASS_HOURS = 12;                   // otherwise, and at most until the browser closes
const PASS = '__Secure-akshar-teacher';
const PASS_ATTRS = 'Path=/api/admin; HttpOnly; Secure; SameSite=Strict';
const signPass = exp => createHmac('sha256', process.env.ADMIN_KEY).update(`teacher-pass:v1:${ENV}:${exp}`).digest('base64url');
export function passCookie(remember) {
  const age = remember ? PASS_DAYS * 86400 : PASS_HOURS * 3600, exp = Math.floor(Date.now() / 1000) + age;
  return `${PASS}=${exp}.${signPass(exp)}; ${remember ? `Max-Age=${age}; ` : ''}${PASS_ATTRS}`;
}
export const clearPassCookie = () => `${PASS}=; Max-Age=0; ${PASS_ATTRS}`;
function hasPass(request) {
  if ((process.env.ADMIN_KEY || '').length < 20) return false;
  const m = (request.headers.get('cookie') || '').match(new RegExp(`(?:^|;\\s*)${PASS}=(\\d{10})\\.([\\w-]{43})(?:;|$)`));
  return !!m && Number(m[1]) > Date.now() / 1000 && sameSecret(m[2], signPass(m[1]));
}
export const isAdmin = request => hasAdminKey(request) || hasPass(request);

// ---- results without names (api/results.js) ----
// Its own key, so the reader never holds the dashboard key. No cookie and no other route accepts it.
export function hasResultsKey(request) {
  const key = process.env.RESULTS_KEY || '', given = (request.headers.get('x-results-key') || '').trim();
  return key.length >= 32 && key !== process.env.ADMIN_KEY && given.length > 0 && given.length <= 200 && sameSecret(given, key);
}
// Stable label for one learner that does not give away their id. The dashboard shows it, so the teacher can match it.
export const resultsCode = id => createHash('sha256').update(`results:v1:${id}`).digest('hex').slice(0, 6);
const istDay = s => new Date((s + 19800) * 1000).toISOString().slice(0, 10); // India day, no clock time
const median = a => a.length ? [...a].sort((x, y) => x - y)[a.length >> 1] : null;
// Lessons and screens count from 0, as in the events. Only answers on a lesson's own screens count (not practice rounds
// or skip checks, which can't be tied to a screen).
export function resultsOf(rec, older = []) {
  const p = cleanProg(rec.prog), ev = [...older, ...(rec.ev || [])].sort((a, b) => a[0] - b[0]);
  const screens = new Map(), checks = new Map(), days = new Set(), count = { errors: 0 };
  const at = (l, s) => { const k = l + ':' + s; if (!screens.has(k)) screens.set(k, { l, s, first: null, last: null, right: 0, wrong: 0, ms: [], again: 0, stuck: 0, left: 0 }); return screens.get(k); };
  const check = d => { if (!checks.has(d)) checks.set(d, { day: d, score: null, answers: [] }); return checks.get(d); };
  for (const [t, k, a, b, c, d, f] of ev) {
    const day = istDay(t); days.add(day);
    if (k === 'a' && f === 0) {
      const x = at(a, b);
      if (x.first === null) x.first = c;                    // the very first tap on this screen: the fairest signal
      x.last = c; if (c) { x.right++; x.ms.push(d); } else x.wrong++;
    } else if (k === 'h') at(a, b).again++;
    else if (k === 'i') at(a, b).stuck++;
    else if (k === 'q') at(a, b).left++;
    else if (k === 'm') check(day).answers.push({ l: a, s: b, ok: c, ms: d });
    else if (k === 'mf') check(day).score = [a, b];
    else if (k === 'e') count.errors++;
  }
  return {
    code: resultsCode(rec.id), app: rec.app || '', lastDay: [...days].at(-1) || null, daysActive: days.size,
    finished: p.fin.flatMap((v, i) => v ? [i] : []), reached: p.max, cardsRead: p.rd.filter(Boolean).length, errors: count.errors,
    screens: [...screens.values()].map(({ ms, ...x }) => ({ ...x, ms: median(ms) })).sort((x, y) => x.l - y.l || x.s - y.s),
    checks: [...checks.values()]
  };
}

// What the phone gets back: never the token hash or the event log.
export const publicView = rec => ({ name: rec.name, nameAt: rec.nameAt, pic: rec.pic, prog: rec.prog });

// ---- nameless totals (api/stats.js) ----
// A phone sends small items with no id, name or time; each call only adds to these totals, so nothing can be
// traced back to one phone. Items: ['p'] a phone counted once, ['f', lesson] lesson finished,
// ['b', lesson, screen] app put away mid-lesson, ['k', lesson, passed 0|1] skip-ahead check, ['e', message, lesson] app error,
// ['c'] a set of read-and-reveal cards finished.
export const STATS_MIN_PHONES = 5;       // totals stay hidden on the dashboard until this many phones have reported
const STATS_MAX_ITEMS = 50, STATS_MAX_ERR_KEYS = 100;
const cleanMsg = m => String(m).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/https?:\/\/\S+/g, '<url>').slice(0, 100);
export function cleanStats(list) {
  const out = []; let phone = false;
  if (!Array.isArray(list)) return out;
  for (const e of list.slice(0, STATS_MAX_ITEMS)) {
    if (!Array.isArray(e)) continue;
    const [k, a, b] = e;
    if (k === 'p' && !phone) { phone = true; out.push(['p']); }
    else if (k === 'c') out.push(['c']);
    else if (k === 'f' && int(a, 0, MAXL - 1)) out.push(['f', a]);
    else if (k === 'b' && int(a, 0, MAXL - 1) && int(b, 0, 500)) out.push(['b', a, b]);
    else if (k === 'k' && int(a, 0, MAXL - 1) && (b === 0 || b === 1)) out.push(['k', a, b]);
    else if (k === 'e' && typeof a === 'string' && a && (b === -1 || int(b, 0, MAXL - 1))) out.push(['e', cleanMsg(a), b]);
  }
  return out;
}
export const emptyStats = () => ({ v: 1, phones: 0, fin: {}, stop: {}, chk: {}, err: {}, cards: 0, since: Date.now(), updated: 0 });
export function addStats(t, items) {
  const inc = (o, key) => { o[key] = (o[key] || 0) + 1; };
  for (const [k, a, b] of items) {
    if (k === 'p') t.phones++;
    else if (k === 'c') t.cards = (t.cards || 0) + 1; // totals saved before cards existed have no such field
    else if (k === 'f') inc(t.fin, a);
    else if (k === 'b') inc(t.stop, `${a}:${b}`);
    else if (k === 'k') inc(t.chk, `${a}:${b}`);
    else if (k === 'e') { const key = `${b}|${a}`; if (t.err[key] || Object.keys(t.err).length < STATS_MAX_ERR_KEYS) inc(t.err, key); else inc(t.err, `${b}|other`); }
  }
  t.updated = Date.now();
  return t;
}
export const readStats = async () => (await readBlob(STATS))?.data || emptyStats();
export async function updateStats(items) {
  for (let tries = 0; tries < 4; tries++) {
    const cur = await readForWrite(STATS);
    const next = addStats(cur ? cur.data : emptyStats(), items);
    try { await writeBlob(STATS, next, cur ? { ifMatch: cur.etag } : { allowOverwrite: false }); return true; }
    catch (e) { if (!(e instanceof BlobPreconditionFailedError) && !/precondition|already exists/i.test(String(e?.message))) throw e; }
  }
  return false;
}
