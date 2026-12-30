// Run: npm test   (uses an in-memory stand-in for the storage)
import './register.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const L = await import('../api/_lib.js');
const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');

test('merge keeps the furthest progress of each side', () => {
  const a = L.cleanProg({ stars: 5, at: [3, 0], max: [9, 0], fin: [false, false], day: { last: 20261214, streak: 2, total: 3 } });
  const b = L.cleanProg({ stars: 2, at: [0, 4], max: [2, 4], fin: [true, false], day: { last: 20261215, streak: 1, total: 4 } });
  const m = L.mergeProg(a, b);
  assert.deepEqual(m.max, [9, 4]); assert.deepEqual(m.fin, [true, false]); assert.equal(m.stars, 5);
  assert.deepEqual(m.day, { last: 20261215, streak: 1, total: 4 });
});
test('bad progress is ignored', () => {
  const p = L.cleanProg({ stars: -1, at: ['x', 2.5, 3], fin: [1, true], day: { last: 'today' } });
  assert.equal(p.stars, 0); assert.deepEqual(p.at, [0, 0, 3]); assert.deepEqual(p.fin, [false, true]); assert.equal(p.day.last, 0);
});
test('events: only known small shapes are kept', () => {
  const now = 1797300000;
  const ev = L.cleanEvents([[now, 'a', 0, 1, 1, 900, 0], [now, 'a', 0, 1], [now, 'x', 1], [1, 'le', 0], [now, 'e', 'boom\nline'], [now, 'le', -1]], now);
  assert.deepEqual(ev, [[now, 'a', 0, 1, 1, 900, 0], [now, 'e', 'boom line']]);
});
test('names are cleaned', () => {
  assert.equal(L.cleanName('  <b>राजू</b>  '), 'bराजू/b');
  assert.equal(L.cleanName('x'.repeat(50)).length, 30);
});
test('restore codes are single use', async () => {
  const code = L.newCode();
  assert.ok(L.isCode(code));
  await L.saveRestoreCode(code, 'AAAAAAAAAAAAAAAAAAAAAA');
  assert.equal(await L.takeRestoreCode(code), 'AAAAAAAAAAAAAAAAAAAAAA');
  assert.equal(await L.takeRestoreCode(code), null);
});
test('nameless totals: only known small items, one phone per call, no ids', async () => {
  const items = L.cleanStats([['p'], ['p'], ['f', 3], ['f', 99], ['b', 2, 7], ['k', 4, 1], ['k', 4, 2], ['e', 'boom\nhttps://x.y/z?a=1', 5], ['e', 'x', 'id'], ['zz', 1], 'junk']);
  assert.deepEqual(items, [['p'], ['f', 3], ['b', 2, 7], ['k', 4, 1], ['e', 'boom <url>', 5]]);
  const t = L.addStats(L.emptyStats(), items);
  assert.equal(t.phones, 1); assert.deepEqual(t.fin, { 3: 1 }); assert.deepEqual(t.stop, { '2:7': 1 }); assert.deepEqual(t.err, { '5|boom <url>': 1 });
  assert.ok(await L.updateStats(items)); assert.ok(await L.updateStats([['f', 3]]));
  const s = await L.readStats();
  assert.equal(s.phones, 1); assert.equal(s.fin[3], 2);
});
test('cards read: kept, merged to the higher count, and never dropped by an older app', () => {
  const old = L.cleanProg({ stars: 9, at: [0], max: [5], fin: [true], day: { last: 20261217, streak: 1, total: 4 } }); // saved before cards existed
  assert.deepEqual(old.rd, []);
  const a = L.cleanProg({ rd: [1, 0, 3] }), b = L.cleanProg({ rd: [0, 2, 1, 5] });
  assert.deepEqual(L.mergeProg(a, b).rd, [1, 2, 3, 5]);
  const m = L.mergeProg(b, old); // a phone still on the old version uploads
  assert.deepEqual(m.rd, [0, 2, 1, 5]); assert.equal(m.stars, 9); assert.equal(m.day.total, 4); assert.deepEqual(m.fin, [true]);
  assert.deepEqual(L.cleanProg({ rd: [-1, 'x', 2.5, 7] }).rd, [0, 0, 0, 7]);
  assert.equal(L.cleanProg({ rd: Array(9999).fill(1) }).rd.length, 500);
});
test('card events and nameless card sets are accepted', () => {
  const now = 1797300000;
  assert.deepEqual(L.cleanEvents([[now, 'cr', 3, 1, 4000], [now, 'cf', 10], [now, 'cr', 3]], now), [[now, 'cr', 3, 1, 4000], [now, 'cf', 10]]);
  // daily memory check: first-tap answers (lesson, step, right, ms) and the finished check (right, asked)
  assert.deepEqual(L.cleanEvents([[now, 'm', 9, 12, 1, 3200], [now, 'mf', 4, 5], [now, 'm', 9]], now), [[now, 'm', 9, 12, 1, 3200], [now, 'mf', 4, 5]]);
  const t = L.emptyStats(); delete t.cards; // totals from before cards
  assert.equal(L.addStats(t, L.cleanStats([['c'], ['c', 'name']])).cards, 2);
});
test('every card uses only letters taught by its lesson, known pictures, and matching roman words', () => {
  const box = { self: {} }; vm.runInNewContext(read('js/cards.js'), box);
  const app = read('js/app.js'), pics = new Set([...app.matchAll(/^([a-z]+):`<svg/gm)].map(m => m[1]));
  const taught = { 1: 'कघबमस', 2: 'ाचतलरय', 3: 'नपदख', 4: 'जहगवआ', 5: 'टडिी', 6: 'ुूशफ', 7: 'भछेैं', 8: 'थधोौ', 10: '्ठढअ', 12: 'झष\u093cएऋ', 16: 'इृ' };
  const whole = { केला: 1, मछली: 1, OTP: 5, PIN: 7, EXP: 13, MRP: 13 }; // met as whole words
  assert.ok(box.self.AKSHAR_CARDS.length <= 500);
  for (const [n, text, ro, pic, hi, hiRo] of box.self.AKSHAR_CARDS) {
    let ok = ''; for (let i = 1; i <= n; i++) ok += taught[i] || '';
    for (const w of text.replace(/,/g, '').split(' ')) {
      if (whole[w] <= n) continue;
      const left = n >= 8 ? w.normalize('NFD').replaceAll('ड\u093c', '') : w;
      for (const ch of left) assert.ok(ok.includes(ch), `card "${text}": ${ch} is not taught by lesson ${n}`);
    }
    assert.equal(text.split(' ').length, ro.split(' ').length, text);
    assert.ok(hi && hiRo && /^[\x20-\x7e]+$/.test(ro + hiRo), text);
    for (const [k] of pic) assert.ok(pics.has(k), `${text}: picture ${k}`);
  }
});
test('app version, service worker version and offline file list agree', () => {
  const v = /VERSION = '([^']+)'/.exec(read('sw.js'))[1];
  assert.ok(read('js/app.js').includes(`APP_V='${v}'`)); assert.ok(read('sw.js').includes("'js/cards.js'"));
});
test('big learner records stay updatable (compressed reads gave a weak ETag and every save failed with 409)', async () => {
  const id = 'BBBBBBBBBBBBBBBBBBBBBB', now = Math.floor(Date.now() / 1000);
  const big = Array.from({ length: 200 }, (_, i) => [now - i, 'a', 1, 2, 1, 900, 0]);
  const add = async ev => L.updateLearner(id, async rec => ({ rec: { ...(rec || { v: 1, id, th: 'x', prog: L.cleanProg({}) }), ev: [...(rec?.ev || []), ...ev] } }));
  assert.ok(!(await add(big)).response);            // create
  assert.ok(!(await add([[now, 'le', 1]])).response); // update a record well over 1 KB
  globalThis.__weakDiffers = true;                 // even a tag that never matches must not block saving
  const saved = await add([[now, 'le', 2]]);
  globalThis.__weakDiffers = false;
  assert.ok(!saved.response);
  assert.equal((await L.readLearner(id)).data.ev.length, 202);
});
test('two uploads at the same moment both keep their events', async () => {
  const id = 'CCCCCCCCCCCCCCCCCCCCCC', now = Math.floor(Date.now() / 1000);
  const add = async ev => L.updateLearner(id, async rec => { await new Promise(r => setTimeout(r, 5)); return { rec: { ...(rec || { v: 1, id, th: 'x', prog: L.cleanProg({}) }), ev: [...(rec?.ev || []), ...ev] } }; });
  await add(Array.from({ length: 100 }, (_, i) => [now - i, 'a', 1, 2, 1, 900, 0]));
  globalThis.__weakDiffers = true;
  const [a, b] = await Promise.all([add([[now, 'le', 1]]), add([[now, 'le', 2]])]);
  globalThis.__weakDiffers = false;
  assert.ok(!a.response && !b.response);
  assert.equal((await L.readLearner(id)).data.ev.length, 102);
});
const call = async (mod, body, admin) => {
  const m = await import(`../api/${mod}.js`);
  const req = new Request('http://x/api/' + mod + (typeof body === 'string' ? body : ''), typeof body === 'string'
    ? { headers: { 'X-Admin-Key': process.env.ADMIN_KEY } }
    : { method: 'POST', headers: { 'Content-Type': 'application/json', ...(admin ? { 'X-Admin-Key': process.env.ADMIN_KEY } : {}) }, body: JSON.stringify(body) });
  const r = await (typeof body === 'string' ? m.GET(req) : m.POST(req));
  return { status: r.status, d: await r.json() };
};
test('"no" after "yes" deletes nothing; approval moves to a restorable trash; history is never trimmed', async () => {
  process.env.ADMIN_KEY ||= 'test-admin-key-0123456789';
  const id = 'DDDDDDDDDDDDDDDDDDDDDD', tok = 'T'.repeat(43), now = Math.floor(Date.now() / 1000);
  // 6,000 events in batches of 300: none dropped, older ones moved to history files.
  for (let i = 0; i < 20; i++) {
    const ev = Array.from({ length: 300 }, (_, j) => [now - 40 * 86400 + i * 300 + j, 'h', 1, 2]);
    assert.equal((await call('sync', { id, tok, prog: {}, ev })).status, 200);
  }
  let rec = (await L.readLearner(id)).data;
  assert.ok(rec.ev.length <= L.RECENT_EVENTS + L.ARCHIVE_CHUNK && rec.hist.length >= 1);
  let one = await call('admin', `?op=learner&id=${id}`);
  assert.equal(one.d.learner.ev.length, 6000);
  // Learner says no: record stays, marked stopped, with a request.
  assert.equal((await call('forget', { id, tok })).status, 200);
  rec = (await L.readLearner(id)).data;
  assert.ok(rec.stopped && rec.delReq.by === 'learner');
  // Says yes again on the same phone: same record continues, request withdrawn.
  assert.equal((await call('sync', { id, tok, prog: {}, ev: [[now, 'le', 1]] })).status, 200);
  rec = (await L.readLearner(id)).data;
  assert.ok(!rec.stopped && !rec.delReq);
  // Teacher asks, approves: gone from the list, in the trash, old key refused with 410; bring back restores all of it.
  await call('admin', { op: 'delete', id }, true);
  assert.ok((await L.readLearner(id)).data.delReq);
  await call('admin', { op: 'approve', id }, true);
  assert.equal(await L.readLearner(id), null);
  assert.equal((await call('admin', '?op=trash')).d.trash.filter(t => t.id === id).length, 1);
  assert.equal((await call('sync', { id, tok, prog: {}, ev: [] })).status, 410);
  await call('admin', { op: 'untrash', id }, true);
  one = await call('admin', `?op=learner&id=${id}`);
  assert.equal(one.d.learner.ev.length, 6001);
  assert.equal((await call('sync', { id, tok, prog: {}, ev: [] })).status, 200);
});
test('an old request is never deleted by itself (owner\'s choice); an idle learner only gets a request', async () => {
  const id = 'EEEEEEEEEEEEEEEEEEEEEE', id2 = 'FFFFFFFFFFFFFFFFFFFFFF';
  await L.writeLearner({ v: 1, id, th: 'x', prog: L.cleanProg({}), ev: [], updated: Date.now(), delReq: { at: Date.now() - 400 * 864e5, by: 'learner' } });
  await L.writeLearner({ v: 1, id: id2, th: 'x', prog: L.cleanProg({}), ev: [], updated: Date.now() - (L.INACTIVE_REQUEST_DAYS + 1) * 864e5 });
  const list = await call('admin', '?op=list');
  assert.equal(L.DELETE_WAIT_DAYS, null);
  assert.ok(list.d.learners.some(l => l.id === id));
  assert.equal(list.d.learners.find(l => l.id === id2).delReq.by, 'idle');
  assert.ok((await L.readLearner(id2)).data);
});
test('admin/words.json matches the lessons in js/app.js (run: node tools/words.mjs)', async () => {
  const { lessonWords } = await import('../tools/words.mjs');
  assert.deepEqual(JSON.parse(read('admin/words.json')).lessons, JSON.parse(JSON.stringify(lessonWords(read('js/app.js')))));
});

test('teacher sign-in: a pass cookie instead of the key, refused when changed, expired or after the key changes', async () => {
  process.env.ADMIN_KEY ||= 'test-admin-key-0123456789';
  const { GET, POST } = await import('../api/admin.js'), old = process.env.ADMIN_KEY;
  const post = (body, h = {}) => POST(new Request('http://x/api/admin', { method: 'POST', headers: { 'Content-Type': 'application/json', ...h }, body: JSON.stringify(body) }));
  const get = async cookie => (await GET(new Request('http://x/api/admin?op=trash', { headers: cookie ? { cookie } : {} }))).status;
  assert.equal((await post({ op: 'login' })).status, 401);
  const wrong = await post({ op: 'login' }, { 'X-Admin-Key': 'wrong-key-000000000000000' });
  assert.equal(wrong.status, 401); assert.equal(wrong.headers.get('set-cookie'), null);
  assert.equal((await post({ op: 'login' }, { 'X-Admin-Key': old, Origin: 'http://evil.example' })).status, 400);
  const long = (await post({ op: 'login', remember: true }, { 'X-Admin-Key': old })).headers.get('set-cookie');
  const short = (await post({ op: 'login' }, { 'X-Admin-Key': old })).headers.get('set-cookie');
  for (const c of [long, short]) { assert.match(c, /Path=\/api\/admin; HttpOnly; Secure; SameSite=Strict/); assert.ok(!c.includes(old)); }
  assert.match(long, /Max-Age=2592000/); assert.ok(!/Max-Age/.test(short));
  const pass = long.split(';')[0], [name, value] = pass.split('='), [exp, sig] = value.split('.');
  assert.equal(await get(), 401); assert.equal(await get(pass), 200); assert.equal(await get('a=b; ' + pass + '; c=d'), 200);
  assert.equal(await get(`${name}=${+exp + 999}.${sig}`), 401); // a longer life can't be written in
  // A pass can't sign in for a new, longer pass; only the key can.
  assert.equal((await post({ op: 'login', remember: true }, { cookie: pass })).status, 401);
  const now = Date.now; Date.now = () => now() + 31 * 864e5;
  try { assert.equal(await get(pass), 401); } finally { Date.now = now; }
  process.env.ADMIN_KEY = 'a-new-key-after-rotation-123';
  try { assert.equal(await get(pass), 401); } finally { process.env.ADMIN_KEY = old; }
  assert.match((await post({ op: 'logout' })).headers.get('set-cookie'), /Max-Age=0/);
});
test('results: own key, read-only, no names or ids, only learners who are sharing', async () => {
  const R = await import('../api/results.js'), A = await import('../api/admin.js');
  const oldA = process.env.ADMIN_KEY, oldR = process.env.RESULTS_KEY;
  const admin = 'admin-key-for-tests-000000000000', key = 'results-key-for-tests-00000000000';
  process.env.ADMIN_KEY = admin; process.env.RESULTS_KEY = key;
  const get = headers => R.GET(new Request('https://x.test/api/results', { headers }));
  const mk = (c, extra) => L.writeLearner({ v: 1, id: c.repeat(22), th: 'hash-secret', created: 1, updated: Date.now(), name: 'गुप्तनाम' + c, nameAt: 1, pic: 0, hidden: false, app: 'akshar-v25', prog: L.cleanProg({ fin: [true], max: [3] }), ev: [], ...extra }, null);
  // 2026-12-28 20:00 UTC is already 29 December in India.
  const t = Date.UTC(2026, 11, 28, 20) / 1000;
  await mk('R', { ev: [[t, 'a', 0, 1, 0, 900, 0], [t + 1, 'a', 0, 1, 1, 2000, 0], [t + 2, 'a', 0, 2, 1, 700, 0], [t + 3, 'a', 0, 2, 0, 1, 1], [t + 4, 'm', 0, 12, 0, 3000], [t + 5, 'mf', 4, 5], [t + 6, 'e', 'secret text']] });
  await mk('S', { stopped: 1 }); await mk('T', { delReq: { at: 1, by: 'learner' } }); await mk('U', { hidden: true });
  assert.equal((await get({})).status, 401);
  assert.equal((await get({ 'x-results-key': admin })).status, 401);
  assert.equal((await get({ 'x-admin-key': admin })).status, 401);
  // The results key opens nothing on the dashboard.
  for (const h of [{ 'x-admin-key': key }, { 'x-results-key': key }]) assert.equal((await A.GET(new Request('https://x.test/api/admin?op=list', { headers: h }))).status, 401);
  const snap = () => JSON.stringify([...globalThis.__blobs]), before = snap();
  const r = await get({ 'x-results-key': key }), text = await r.text(), d = JSON.parse(text);
  assert.equal(r.status, 200); assert.equal(r.headers.get('cache-control'), 'no-store');
  assert.equal(snap(), before); // nothing in the store changed
  for (const bad of ['गुप्तनाम', 'hash-secret', 'secret text', 'R'.repeat(22)]) assert.ok(!text.includes(bad), bad);
  const codes = d.learners.map(x => x.code);
  for (const c of 'STU') assert.ok(!codes.includes(L.resultsCode(c.repeat(22))), c);
  const me = d.learners.find(x => x.code === L.resultsCode('R'.repeat(22)));
  assert.equal(me.lastDay, '2026-12-29'); assert.equal(me.errors, 1); assert.deepEqual(me.finished, [0]);
  assert.deepEqual(me.screens.map(x => [x.s, x.first, x.last, x.right, x.wrong, x.ms]), [[1, 0, 1, 1, 1, 2000], [2, 1, 1, 1, 0, 700]]);
  assert.deepEqual(me.checks, [{ day: '2026-12-29', score: [4, 5], answers: [{ l: 0, s: 12, ok: 0, ms: 3000 }] }]);
  assert.deepEqual(Object.keys(R), ['GET']);
  // Switched off without a key, and never the same key as the dashboard.
  delete process.env.RESULTS_KEY; assert.equal((await get({ 'x-results-key': '' })).status, 401);
  process.env.RESULTS_KEY = admin; assert.equal((await get({ 'x-results-key': admin })).status, 401);
  const { report } = await import('../tools/results.mjs');
  const one = { v: 1, unread: 0, learners: [me] };
  assert.match(report(one, [[[12, 'बस', 'word']]]), /Next set: NEW[\s\S]*Bring back: बस/);
  assert.match(report(one, [[], []]), /Next set: REVISION/);
  for (const [k, v] of [['ADMIN_KEY', oldA], ['RESULTS_KEY', oldR]]) if (v === undefined) delete process.env[k]; else process.env[k] = v;
});
