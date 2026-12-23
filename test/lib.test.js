// Run: npm test   (uses an in-memory stand-in for the storage)
import './register.js';
import test from 'node:test';
import assert from 'node:assert/strict';
const L = await import('../api/_lib.js');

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
