// Shared helpers for the three small server functions (sync, restore, admin).
// Files starting with "_" in /api are not served as routes by Vercel.
//
// Storage: one private Vercel Blob store in Mumbai (bom1). Nothing here is public:
// every read and write goes through these functions with the store's own token.
//   <env>/learners/<id>.json   one learner: token hash, name, progress, recent learning events
//   <env>/restore/<hash>.json  one-time restore code made by the teacher, deleted on use, expires in 7 days
//   <env>/gone/<id>            marker that a learner asked to be deleted, so an old phone cannot re-create them
// <env> is "prod" on the live site and "preview" elsewhere, so tests never mix with real learners.
import { get, put, del, list, BlobPreconditionFailedError } from '@vercel/blob';
import { createHash, timingSafeEqual, randomBytes } from 'node:crypto';

export const ENV = process.env.VERCEL_ENV === 'production' ? 'prod' : 'preview';
const LEARNER = id => `${ENV}/learners/${id}.json`;
const RESTORE = h => `${ENV}/restore/${h}.json`;
const GONE = id => `${ENV}/gone/${id}`;

export const MAX_BODY = 48 * 1024;      // a sync with 300 events is about 10 KB
export const MAX_EVENTS_IN = 300;       // per request
export const MAX_EVENTS_KEPT = 4000;    // per learner, oldest dropped first (months of daily use)
export const EVENT_MAX_AGE_S = 120 * 86400;
export const INACTIVE_DELETE_DAYS = 730; // learners not seen for 2 years are removed (see privacy.html)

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
export function cleanProg(s) {
  const p = { stars: 0, at: [], max: [], fin: [], day: { last: 0, streak: 0, total: 0 } };
  if (!s || typeof s !== 'object') return p;
  if (int(s.stars, 0, 1e6)) p.stars = s.stars;
  const arr = (a, ok) => Array.isArray(a) ? a.slice(0, MAXL).map(ok) : [];
  p.at = arr(s.at, v => int(v, 0, 10000) ? v : 0);
  p.max = arr(s.max, v => int(v, 0, 10000) ? v : 0);
  p.fin = arr(s.fin, v => v === true);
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
const EV_NUM_ARGS = { o: 3, ls: 2, cs: 1, a: 5, le: 1, pe: 1, ce: 3, q: 3, h: 2, i: 2, bg: 2, sw: 0, n: 0 };
export function cleanEvents(list, nowS) {
  if (!Array.isArray(list)) return [];
  const out = [];
  for (const e of list.slice(0, MAX_EVENTS_IN)) {
    if (!Array.isArray(e) || e.length < 2) continue;
    const [t, k] = e;
    if (!int(t, nowS - EVENT_MAX_AGE_S, nowS + 86400)) continue;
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
async function readBlob(pathname) {
  const r = await get(pathname, { access: 'private', useCache: false });
  if (!r || r.statusCode !== 200) return null;
  const text = await new Response(r.stream).text();
  try { return { data: JSON.parse(text), etag: r.blob.etag }; } catch { return null; }
}
const writeBlob = (pathname, data, opts = {}) => put(pathname, JSON.stringify(data), {
  access: 'private', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true, cacheControlMaxAge: 60, ...opts
});

export const readLearner = id => readBlob(LEARNER(id));
export const writeLearner = (rec, etag) => writeBlob(LEARNER(rec.id), rec, etag ? { ifMatch: etag } : { allowOverwrite: false });
export const isGone = async id => !!(await readBlob(GONE(id)));
export async function deleteLearner(id) {
  await put(GONE(id), '{}', { access: 'private', contentType: 'application/json', allowOverwrite: true, addRandomSuffix: false });
  try { await del(LEARNER(id)); } catch {}
}
// Read-modify-write with optimistic locking: if two writes race, the loser reads again and retries.
export async function updateLearner(id, fn) {
  for (let tries = 0; tries < 3; tries++) {
    const cur = await readLearner(id);
    const next = await fn(cur ? cur.data : null);
    if (!next || next.response) return next;
    try { await writeLearner(next.rec, cur?.etag); return next; }
    catch (e) { if (!(e instanceof BlobPreconditionFailedError) && !/precondition|already exists/i.test(String(e?.message))) throw e; }
  }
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
export function isAdmin(request) {
  const key = process.env.ADMIN_KEY || '';
  // Own header, not Authorization, so it never clashes with the host's login on preview links.
  const given = (request.headers.get('x-admin-key') || '').trim();
  return key.length >= 20 && given.length > 0 && given.length <= 200 && sameSecret(given, key);
}

// What the phone gets back: never the token hash or the event log.
export const publicView = rec => ({ name: rec.name, nameAt: rec.nameAt, pic: rec.pic, prog: rec.prog });
