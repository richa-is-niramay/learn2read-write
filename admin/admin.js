'use strict';
// Teacher dashboard. Talks only to /api/admin on this site, signed in by a cookie this script cannot read.
// The key typed below is sent once, to sign in, and is never stored by this page.
// Learner names come from phones: always escaped before they are shown.
{
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const COLORS = ['#e5306f', '#1257b8', '#1f9d55', '#ff7a1a', '#7b3fd1', '#0f9aa8', '#c2185b', '#5d7d10', '#b8860b', '#3949ab', '#d84315', '#00897b'];
const TZ = 'Asia/Kolkata';
const dayKey = s => new Date(s * 1000).toLocaleDateString('en-CA', { timeZone: TZ }); // 2026-12-15
const fmtDay = k => new Date(k + 'T12:00:00+05:30').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: TZ });
const fmtTime = s => new Date(s * 1000).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: TZ });
const ago = ms => { const m = Math.round((Date.now() - ms) / 60000); return m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} days ago`; };
const first = s => { try { return [...new Intl.Segmenter('hi', { granularity: 'grapheme' }).segment(s)][0]?.segment || '' } catch { return [...s][0] || '' } };

sessionStorage.removeItem('akshar-admin'); // the key used to be kept here
let learners = [], waitDays = null, answerDays = 90, trash = [], trashDays = 30;
const BY = { learner: 'the learner (said “no” in the app)', teacher: 'you (Delete button)', idle: 'automatic: 2 years without use' };
const left = at => waitDays ? Math.max(0, waitDays - Math.floor((Date.now() - at) / 864e5)) : null;
const age = at => Math.floor((Date.now() - at) / 864e5);
const reqLine = r => `Deletion asked by ${BY[r.by] || r.by} on ${fmtTime(Math.floor(r.at / 1000))}.${waitDays ? ` Deleted automatically in ${left(r.at)} days if not answered.` : r.by === 'learner' ? (age(r.at) >= answerDays ? ` OVERDUE: waiting ${age(r.at)} days; the law expects an answer within ${answerDays}.` : ` Please answer within ${answerDays - age(r.at)} days (DPDP).`) : ''}`;

async function api(path, body, key) {
  const r = await fetch('/api/admin' + path, {
    // same-origin credentials: preview links sit behind Vercel's login cookie, which must travel with the call.
    method: body ? 'POST' : 'GET', cache: 'no-store', credentials: 'same-origin',
    headers: { ...(key ? { 'X-Admin-Key': key } : {}), ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined
  });
  if (r.status === 401 || r.status === 403) {
    const d = await r.json().catch(() => null);
    // Our own answer says "key needed"; anything else is the host (for example an expired Vercel login on a preview link).
    if (d && d.error === 'key needed') lock(key ? 'That key did not work. Check for a missing or extra character.' : signedIn ? 'Your sign-in has ended. Please sign in again.' : '');
    else lock('The site asked for a sign-in first. Reload this page (sign in to Vercel if asked), then sign in again.');
    throw new Error('locked');
  }
  if (!r.ok) throw new Error('Server said ' + r.status);
  return r.json();
}
const status = t => { $('status').textContent = t || ''; };

let signedIn = false;
function lock(msg) {
  signedIn = false; learners = []; trash = []; status('');
  for (const id of ['list', 'totals', 'detail']) $(id).innerHTML = ''; // no learner data left behind the sign-in box
  $('login').hidden = false; $('list').hidden = true; $('totals').hidden = true; $('detail').hidden = true; $('bar').hidden = true;
  $('loginMsg').textContent = msg || ''; $('key').value = '';
}
async function unlock() {
  const key = $('key').value.trim(); if (!key) return;
  $('loginMsg').textContent = 'Checking…'; $('go').disabled = true;
  try {
    await api('', { op: 'login', remember: $('remember').checked }, key);
    await open();
    if (!signedIn) $('loginMsg').textContent = 'Signed in, but this browser did not keep the sign-in. Allow cookies for this site and try again.';
  } catch (e) { if (e.message !== 'locked') $('loginMsg').textContent = 'Could not sign in. Check the internet and try again.'; }
  $('go').disabled = false;
}
// Shows the dashboard if this browser is signed in, else the sign-in box.
async function open() {
  try { await load(); } catch (e) {
    if (e.message !== 'locked') { $('bar').hidden = false; $('login').hidden = true; status('Could not load. Check the internet, then tap Refresh.'); }
    return;
  }
  signedIn = true; $('login').hidden = true; $('bar').hidden = false; $('loginMsg').textContent = ''; $('key').value = '';
}
async function signOut() {
  try { await api('', { op: 'logout' }); lock('Signed out on this device.'); }
  catch (e) { if (e.message !== 'locked') status('Not signed out yet: no connection. Try again when online.'); }
}

// ---- turning events into numbers ----
// Minutes: within one day, gaps of up to 5 minutes between events count as learning time.
function minutesByDay(ev) {
  const byDay = new Map();
  const ts = ev.map(e => e[0]).sort((a, b) => a - b);
  for (let i = 0; i < ts.length; i++) {
    const k = dayKey(ts[i]), gap = i ? ts[i] - ts[i - 1] : Infinity;
    const add = gap <= 300 && dayKey(ts[i - 1]) === k ? gap : 20;
    byDay.set(k, (byDay.get(k) || 0) + add);
  }
  return byDay; // seconds
}
function lastDays(n) { const out = []; for (let i = n - 1; i >= 0; i--) out.push(dayKey(Date.now() / 1000 - i * 86400)); return out; }
const VOICE = ['no voice', 'Hindi voice', 'English voice only'];
function summary(l) {
  const ev = l.ev || [], p = l.prog || {};
  const mins = minutesByDay(ev), d7 = lastDays(7);
  const wrong = ev.filter(e => e[1] === 'a' && e[4] === 0).length, right = ev.filter(e => e[1] === 'a' && e[4] === 1).length;
  const opens = ev.filter(e => e[1] === 'o'), lastOpen = opens[opens.length - 1];
  const quits = ev.filter(e => e[1] === 'q').length, errors = ev.filter(e => e[1] === 'e').length;
  return {
    fin: (p.fin || []).filter(Boolean).length, stars: p.stars || 0,
    cards: (p.rd || []).filter(Boolean).length, cardReads: (p.rd || []).reduce((a, n) => a + n, 0),
    streak: p.day?.streak || 0, days: p.day?.total || 0,
    min7: Math.round(d7.reduce((a, k) => a + (mins.get(k) || 0), 0) / 60),
    activeDays30: [...mins.keys()].length,
    wrongRate: right + wrong ? Math.round(wrong / (right + wrong) * 100) : null,
    voice: lastOpen ? VOICE[lastOpen[3]] : '', installed: lastOpen ? lastOpen[2] === 1 : null,
    quits, errors, mins
  };
}
// Screens where the learner struggles: wrong answers, slow answers, "hear again", stuck with no tap, leaving.
function struggles(ev) {
  const m = new Map(), get = (l, s) => { const k = l + ':' + s; if (!m.has(k)) m.set(k, { l, s, wrong: 0, right: 0, ms: [], hear: 0, idle: 0, quit: 0 }); return m.get(k); };
  for (const e of ev) {
    if (e[1] === 'a') { const x = get(e[2], e[3]); if (e[4]) { x.right++; x.ms.push(e[5]); } else x.wrong++; }
    else if (e[1] === 'h') get(e[2], e[3]).hear++;
    else if (e[1] === 'i') get(e[2], e[3]).idle++;
    else if (e[1] === 'q') get(e[2], e[3]).quit++;
  }
  return [...m.values()].map(x => ({ ...x, med: x.ms.length ? x.ms.sort((a, b) => a - b)[x.ms.length >> 1] : 0, score: x.wrong * 3 + x.idle * 2 + x.hear + x.quit * 3 }))
    .filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 12);
}
const where = (l, s) => `Lesson ${l + 1}, screen ${s + 1}`;
const MODE = ['lesson', 'practice', 'skip check'];
function describe(e) {
  const [, k, a, b, c, d, f] = e;
  switch (k) {
    case 'o': return `Opened the app (${a ? 'installed' : 'in browser'}, ${VOICE[b]}${c > 1 ? `, ${c} learners on phone` : ''})`;
    case 'ls': return `Started lesson ${a + 1}${b ? ` at screen ${b + 1}` : ''}`;
    case 'cs': return `Tried to skip lesson ${a + 1} with a check`;
    case 'a': return `${c ? 'Right' : 'Wrong'} answer · ${where(a, b)} · ${(d / 1000).toFixed(1)} s · ${MODE[f] || ''}`;
    case 'le': return `Finished lesson ${a + 1} 🎉`;
    case 'pe': return `Finished a practice round of lesson ${a + 1}`;
    case 'ce': return `Skip check for lesson ${a + 1}: ${b ? 'passed' : 'not passed'} (${c} wrong)`;
    case 'q': return `Left early · ${where(a, b)} after ${(c / 1000).toFixed(0)} s`;
    case 'h': return `Tapped "hear again" · ${where(a, b)}`;
    case 'i': return `No tap for 9 s · ${where(a, b)}`;
    case 'bg': return `Put the app away mid-lesson · ${where(a, b)}`;
    case 'cr': return `Read card ${a + 1}${b ? ` · ${b} word${b > 1 ? 's' : ''} tapped for help` : ' · no help'} · ${(c / 1000).toFixed(1)} s`;
    case 'cf': return `Finished a set of ${a} cards`;
    case 'm': return `Memory check · ${where(a, b)} word · ${c ? 'remembered' : 'not remembered'} (first tap) · ${(d / 1000).toFixed(1)} s`;
    case 'mf': return `Finished the daily memory check: ${a} of ${b} remembered`;
    case 'sw': return 'Switched to this learner';
    case 'n': return 'Restored on a new phone';
    case 'sf': return `Phone could not send for ${a < 1 ? 'under a day' : a + ' day' + (a > 1 ? 's' : '')} (${b} tries, last answer ${c || 'no connection'})`;
    case 'e': return `App error: ${a}`;
    default: return k;
  }
}

// ---- list ----
async function load() {
  status('Loading…');
  const d = await api('?op=list');
  learners = d.learners.sort((a, b) => (b.updated || 0) - (a.updated || 0));
  waitDays = d.waitDays ?? null; answerDays = d.answerDays || 90; trashDays = d.trashDays || 30;
  try { trash = (await api('?op=trash')).trash || []; } catch { trash = []; }
  renderList(); status(learners.length ? '' : 'No learners have shared their progress yet.');
  loadTotals();
}

// ---- nameless totals from all phones (no names, no ids) ----
async function loadTotals() {
  const box = $('totals');
  let t;
  try { t = await api('?op=stats'); } catch { box.hidden = true; return; }
  box.hidden = false;
  if (!t.ready) {
    box.innerHTML = `<h2 id="totalsH">All phones (nameless)</h2><p class="sub">${t.phones} of ${t.min} phones so far. Totals show once ${t.min} phones have reported, so they can't point to one person.</p>`;
    return;
  }
  const top = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n);
  const lessons = Object.keys(t.fin).map(Number).sort((a, b) => a - b);
  const chk = {}; for (const [k, v] of Object.entries(t.chk)) { const [l, p] = k.split(':'); (chk[l] = chk[l] || [0, 0])[+p] += v; }
  box.innerHTML = `<h2 id="totalsH">All phones (nameless)</h2>
    <p class="sub">${t.phones} phones since ${fmtTime(Math.floor(t.since / 1000))}. Counts only, no names. Card sets finished: ${t.cards || 0}.</p>
    <div class="cols">
      <div><h3>Lessons finished</h3><table><thead><tr><th>Lesson</th><th class="n">Times</th></tr></thead><tbody>
        ${lessons.map(l => `<tr><td>Lesson ${l + 1}</td><td class="n">${t.fin[l]}</td></tr>`).join('') || '<tr><td colspan="2">None yet</td></tr>'}</tbody></table></div>
      <div><h3>Where lessons were left</h3><table><thead><tr><th>Place</th><th class="n">Times</th></tr></thead><tbody>
        ${top(t.stop, 8).map(([k, v]) => { const [l, s] = k.split(':').map(Number); return `<tr><td>${where(l, s)}</td><td class="n">${v}</td></tr>`; }).join('') || '<tr><td colspan="2">None yet</td></tr>'}</tbody></table></div>
      <div><h3>Skip-ahead checks</h3><table><thead><tr><th>Into</th><th class="n">Passed</th><th class="n">Not yet</th></tr></thead><tbody>
        ${Object.entries(chk).map(([l, [no, yes]]) => `<tr><td>Lesson ${+l + 2}</td><td class="n">${yes}</td><td class="n">${no}</td></tr>`).join('') || '<tr><td colspan="3">None yet</td></tr>'}</tbody></table></div>
      <div><h3>App errors</h3><table><thead><tr><th>Error</th><th class="n">Times</th></tr></thead><tbody>
        ${top(t.err, 8).map(([k, v]) => { const i = k.indexOf('|'), l = +k.slice(0, i); return `<tr><td>${esc(k.slice(i + 1))}${l >= 0 ? ` <span class="sub">· lesson ${l + 1}</span>` : ''}</td><td class="n">${v}</td></tr>`; }).join('') || '<tr><td colspan="2">None</td></tr>'}</tbody></table></div>
    </div>`;
}
function avatar(l) { return `<span class="ava" data-c="${l.pic | 0}">${esc(first(l.name || '?'))}</span>`; }
const paint = root => root.querySelectorAll('.ava[data-c]').forEach(a => { a.style.background = COLORS[+a.dataset.c] || COLORS[0]; });
function renderList() {
  const show = $('showHidden').checked, box = $('list');
  $('detail').hidden = true; box.hidden = false; $('totals').hidden = !$('totals').innerHTML;
  const asks = learners.filter(l => l.delReq);
  const head = (asks.length ? `<div class="card asks"><h2>Waiting for your approval</h2>
    <p class="sub">Nothing is deleted until you approve. A learner's own request has a legal right behind it (DPDP): answer it within ${answerDays} days.</p>
    ${asks.map(l => `<div class="ask"><div><b>${esc(l.name || 'No name yet')}</b><div class="sub">${esc(reqLine(l.delReq))}</div></div>
      <div class="row"><button class="danger" type="button" data-approve="${esc(l.id)}">Approve deletion</button><button class="ghost" type="button" data-keep="${esc(l.id)}">Keep</button></div></div>`).join('')}</div>` : '')
    + (trash.length ? `<details class="card"><summary>Deleted (restorable for ${trashDays} days): ${trash.length}</summary>
    ${trash.map(t => `<div class="ask"><div><b>${esc(t.name || 'No name yet')}</b><div class="sub">Deleted ${fmtTime(Math.floor(t.trashedAt / 1000))}${t.how === 'auto' ? ' (request unanswered)' : ''} · removed for good in ${Math.max(0, trashDays - Math.floor((Date.now() - t.trashedAt) / 864e5))} days</div></div>
      <button class="ghost" type="button" data-untrash="${esc(t.id)}">Bring back</button></div>`).join('')}</details>` : '');
  box.innerHTML = head + learners.filter(l => show || !l.hidden).map(l => {
    const s = summary(l), top = struggles(l.ev || []).find(x => x.wrong + x.idle > 0);
    return `<button class="learner${l.hidden ? ' hid' : ''}" data-id="${esc(l.id)}">
      <div class="who">${avatar(l)}<div><div class="name">${esc(l.name || 'No name yet')}</div><div class="sub">Last seen ${ago(l.updated || l.created)}${l.hidden ? ' · hidden' : ''}${l.stopped ? ' · sharing stopped' : ''}</div></div></div>
      <div class="kpis"><div class="kpi"><b>${s.fin}</b><span>lessons done</span></div><div class="kpi"><b>${s.min7}</b><span>min this week</span></div><div class="kpi"><b>${s.days}</b><span>days learned</span></div></div>
      ${top ? `<div class="flag">Hardest: ${where(top.l, top.s)} (${top.wrong} wrong, ${top.idle} stuck)</div>` : ''}
      ${s.voice === VOICE[0] || s.voice === VOICE[2] ? `<div class="flag bad">Phone has ${s.voice}: lessons may not speak Hindi</div>` : ''}
      ${s.errors ? `<div class="flag bad">${s.errors} app error${s.errors > 1 ? 's' : ''} in 30 days</div>` : ''}
    </button>`;
  }).join('');
  paint(box);
  box.querySelectorAll('.learner').forEach(b => b.onclick = () => openLearner(b.dataset.id));
  box.querySelectorAll('[data-approve]').forEach(b => b.onclick = () => approve(b.dataset.approve));
  box.querySelectorAll('[data-keep]').forEach(b => b.onclick = () => keep(b.dataset.keep));
  box.querySelectorAll('[data-untrash]').forEach(b => b.onclick = async () => { await api('', { op: 'untrash', id: b.dataset.untrash }); status('Brought back.'); await load(); });
}
async function approve(id) {
  const l = learners.find(x => x.id === id);
  if (!confirm(`Delete all data of ${l?.name || 'this learner'} from the server? It stays restorable for ${trashDays} days, then it is gone for good.`)) return;
  await api('', { op: 'approve', id }); status('Deleted. Restorable for ' + trashDays + ' days.'); await load();
}
async function keep(id) {
  const l = learners.find(x => x.id === id);
  const fromLearner = l?.delReq?.by === 'learner';
  if (!confirm(fromLearner ? 'The learner asked for this. Keep the data only if you have a lawful reason (for example a legal duty to keep it). Keep it?' : 'Keep this learner\'s data?')) return;
  await api('', { op: 'keep', id }); status('Kept.'); await load();
}

// ---- words from lessons ----
// admin/words.json (made by tools/words.mjs) names the letter or word each lesson screen teaches. A word counts from
// answers on its own lesson screens only: practice rounds and skip-ahead checks pick screens at random, so their
// answers can't be tied to a word.
let wordMap = null;
const loadWords = async () => wordMap ||= await fetch('/admin/words.json', { cache: 'no-cache', credentials: 'same-origin' }).then(r => r.ok ? r.json() : null).catch(() => null);
function wordsOf(l, map) {
  const by = new Map(); // word -> {w, kind, lessons:Set, right, wrong, last, seen}
  const p = l.prog || {}, ev = l.ev || [];
  const skipped = new Set(ev.filter(e => e[1] === 'ce' && e[3] === 1).map(e => e[2]));
  // Passing the check also marks every screen as reached, so a skipped lesson is one with no answers on its own screens.
  const answeredIn = new Set(ev.filter(e => e[1] === 'a' && e[6] === 0).map(e => e[2]));
  map.lessons.forEach((steps, li) => steps.forEach(([s, w, kind]) => {
    const o = by.get(w) || { w, kind, lessons: new Set(), right: 0, wrong: 0, last: null, seen: false, skip: false };
    o.lessons.add(li);
    if (!(p.fin?.[li] && skipped.has(li) && !answeredIn.has(li)) && (p.fin?.[li] || (p.max?.[li] || 0) > 0 && p.max[li] >= s)) o.seen = true;
    if (p.fin?.[li] && skipped.has(li) && !answeredIn.has(li)) o.skip = true;
    by.set(w, o);
  }));
  const at = new Map(); map.lessons.forEach((steps, li) => steps.forEach(([s, w]) => at.set(li + ':' + s, w)));
  for (const e of ev) {
    if (e[1] !== 'a' || e[6] !== 0) continue; // lesson screens only
    const o = by.get(at.get(e[2] + ':' + e[3])); if (!o) continue;
    if (e[4] === 1) o.right++; else o.wrong++;
    o.last = e[4];
  }
  const out = { learnt: [], shaky: [], seen: [], skip: [], letters: [] };
  for (const o of by.values()) {
    const answered = o.right + o.wrong > 0;
    const bucket = answered ? (o.last === 1 && o.wrong * 2 <= o.right ? 'learnt' : 'shaky') : o.skip ? 'skip' : o.seen ? 'seen' : null;
    if (!bucket) continue;
    (o.kind === 'letter' ? out.letters : out[bucket]).push({ ...o, bucket });
  }
  return out;
}
const chip = o => `<span class="chip ${o.bucket}"${o.kind === 'en' ? ' lang="en"' : ' lang="hi"'} title="Lesson ${[...o.lessons].map(x => x + 1).join(', ')}: ${o.right} right, ${o.wrong} wrong">${esc(o.w)}${o.right + o.wrong ? ` <small>${o.right}✓ ${o.wrong}✗</small>` : ''}</span>`;
function wordsCard(l, map) {
  if (!map) return '<div class="card"><h2>Words from lessons</h2><p class="msg">The word list could not be loaded.</p></div>';
  const g = wordsOf(l, map), n = g.learnt.length + g.shaky.length + g.seen.length + g.skip.length;
  const group = (title, list, note) => list.length ? `<h3>${title} (${list.length})</h3>${note ? `<p class="sub">${note}</p>` : ''}<div class="chips">${list.map(chip).join('')}</div>` : '';
  return `<div class="card"><h2>Words from lessons</h2>${n ? '' : '<p class="msg">No lesson words reached yet.</p>'}
    ${group('Read right', g.learnt, 'Last answer right, and at most one wrong for every two right.')}
    ${group('Needs practice', g.shaky, 'Last answer wrong, or many wrong answers.')}
    ${group('Seen, no answers recorded', g.seen, 'Screen reached, but no answers were uploaded for it (for example before uploads worked).')}
    ${group('Skipped ahead', g.skip, 'Lesson passed with the skip-ahead check, so these screens were not done.')}
    ${g.letters.length ? `<details><summary>Letters and sounds (${g.letters.length})</summary><div class="chips">${g.letters.map(chip).join('')}</div></details>` : ''}
    <p class="sub">Counts come from lesson screens only. Practice rounds and skip-ahead checks don't name a word, so they are not counted.</p></div>`;
}

// ---- daily memory check (events m and mf) ----
// Words learned on earlier days, shown as a picture with 3 look-alike written words and no sound; only the first tap counts.
function memoryCard(l, map) {
  const ev = l.ev || [], at = new Map();
  map?.lessons.forEach((steps, li) => steps.forEach(([s, w]) => at.set(li + ':' + s, w)));
  const days = new Map(), per = new Map(); // day -> answers; word -> {right, wrong, last}
  for (const e of ev) {
    if (e[1] !== 'm') continue;
    const w = at.get(e[2] + ':' + e[3]) || `L${e[2] + 1}·${e[3] + 1}`, k = dayKey(e[0]);
    if (!days.has(k)) days.set(k, []); days.get(k).push({ w, ok: e[4] === 1 });
    const o = per.get(w) || { w, right: 0, wrong: 0, last: 0 }; if (e[4] === 1) o.right++; else o.wrong++; o.last = e[4]; per.set(w, o);
  }
  if (!days.size) return '<div class="card"><h2>Daily memory check</h2><p class="msg">No memory checks yet. The first one comes before the first lesson of a day, once 5 words were learned on earlier days.</p></div>';
  const all = [...days.values()].flat(), right = all.filter(x => x.ok).length;
  const forgot = [...per.values()].filter(o => o.last === 0);
  const tag = x => `<span class="chip ${x.ok ? 'learnt' : 'shaky'}" lang="hi">${esc(x.w)} <small>${x.ok ? '✓' : '✗'}</small></span>`;
  return `<div class="card"><h2>Daily memory check</h2>
    <p class="sub">5 words learned on earlier days: a picture and 3 look-alike written words, no sound, first tap only. Guessing would get about 1 in 3.</p>
    <table><tr><td>Remembered on first tap</td><td class="n">${right} of ${all.length} (${Math.round(right * 100 / all.length)}%)</td></tr>${forgot.length ? `<tr><td>Forgotten last time (asked again first)</td><td class="n">${forgot.length}</td></tr>` : ''}</table>
    ${[...days.entries()].reverse().slice(0, 14).map(([k, xs]) => `<h3>${fmtDay(k)} · ${xs.filter(x => x.ok).length} of ${xs.length}</h3><div class="chips">${xs.map(tag).join('')}</div>`).join('')}</div>`;
}

// ---- one learner ----
async function openLearner(id) {
  status('Loading…');
  const [{ learner: l }, map] = await Promise.all([api('?op=learner&id=' + encodeURIComponent(id)), loadWords()]);
  status('');
  const s = summary(l), days = lastDays(30), max = Math.max(60, ...days.map(k => s.mins.get(k) || 0));
  const st = struggles(l.ev || []), errs = (l.ev || []).filter(e => e[1] === 'e').slice(-10).reverse();
  const box = $('detail'); $('list').hidden = true; $('totals').hidden = true; box.hidden = false;
  box.innerHTML = `<button class="ghost back" id="back" type="button">← All learners</button>
  <div class="card"><div class="who">${avatar(l)}<div><div class="name">${esc(l.name || 'No name yet')}</div>
   <div class="sub">Joined ${fmtTime(Math.floor((l.created || 0) / 1000))} · last seen ${ago(l.updated || l.created)} · app ${esc(l.app || '?')} · ${esc(s.voice || 'voice unknown')}${s.installed === null ? '' : s.installed ? ' · installed' : ' · in browser'}${l.code ? ` · results code ${esc(l.code)}` : ''}</div></div></div>
   <div class="kpis top"></div>
  </div>
  <div class="grid2">
   <div class="card"><h2>Minutes per day (last 30 days, India time)</h2><div class="chart" id="chart" role="img" aria-label="Minutes learned per day for the last 30 days"></div>
    <details><summary>Show as table</summary><table><tr><th>Day</th><th class="n">Minutes</th></tr>${days.filter(k => s.mins.get(k)).map(k => `<tr><td>${fmtDay(k)}</td><td class="n">${Math.round(s.mins.get(k) / 60)}</td></tr>`).join('') || '<tr><td colspan="2">No learning yet</td></tr>'}</table></details></div>
   <div class="card"><h2>Where they get stuck</h2>${st.length ? `<table><tr><th>Screen</th><th class="n">Wrong</th><th class="n">Right</th><th class="n">Typical time</th><th class="n">Hear again</th><th class="n">Stuck</th><th class="n">Left</th></tr>
    ${st.map(x => `<tr><td class="nw">L${x.l + 1} · screen ${x.s + 1}</td><td class="n">${x.wrong}</td><td class="n">${x.right}</td><td class="n">${x.med ? (x.med / 1000).toFixed(1) + ' s' : '–'}</td><td class="n">${x.hear}</td><td class="n">${x.idle}</td><td class="n">${x.quit}</td></tr>`).join('')}</table>` : '<p class="msg">Nothing hard so far.</p>'}</div>
   <div class="card"><h2>Progress</h2><table>
    <tr><td>Lessons finished</td><td class="n">${s.fin}</td></tr><tr><td>Stars</td><td class="n">${s.stars}</td></tr>
    <tr><td>Different cards read</td><td class="n">${s.cards}</td></tr><tr><td>Card reads in total</td><td class="n">${s.cardReads}</td></tr>
    <tr><td>Learning days in total</td><td class="n">${s.days}</td></tr><tr><td>Current streak</td><td class="n">${s.streak}</td></tr>
    <tr><td>Wrong first answers</td><td class="n">${s.wrongRate === null ? '–' : s.wrongRate + '%'}</td></tr><tr><td>Lessons left early</td><td class="n">${s.quits}</td></tr>
    ${(l.prog?.max || []).map((m, i) => `<tr><td>Lesson ${i + 1}</td><td class="n">${l.prog.fin[i] ? 'done' : m ? 'at screen ' + (m + 1) : 'not started'}</td></tr>`).join('')}</table></div>
   ${wordsCard(l, map)}
   ${memoryCard(l, map)}
   <div class="card"><h2>Recent activity</h2><div class="tl"><table>${(l.ev || []).slice(-80).reverse().map(e => `<tr><td class="sub">${fmtTime(e[0])}</td><td>${esc(describe(e))}</td></tr>`).join('') || '<tr><td>No activity yet</td></tr>'}</table></div>
    ${errs.length ? `<h3>App errors</h3><table>${errs.map(e => `<tr><td class="sub">${fmtTime(e[0])}</td><td>${esc(e[2])}</td></tr>`).join('')}</table>` : ''}</div>
   <div class="card"><h2>Manage</h2>
    <div class="row"><input type="text" id="newName" maxlength="30" value="${esc(l.name || '')}" aria-label="Name"><button id="rename" type="button">Save name</button></div>
    <h3>New phone</h3><p class="sub">Makes a one-time link (valid 7 days). Send it to the learner or scan it with the new phone's camera. Their progress comes back, and the old phone stops sending.</p>
    <button id="mkRestore" type="button">Make restore link</button><div class="restore" id="restoreBox"></div>
    <h3>Other</h3><div class="row"><button class="ghost" id="hide" type="button">${l.hidden ? 'Show in list' : 'Hide from list'}</button>
    ${l.delReq ? '' : '<button class="danger" id="del" type="button">Ask to delete all their data</button>'}</div>
    ${l.delReq ? `<p class="sub">${esc(reqLine(l.delReq))}</p><div class="row"><button class="danger" id="approve" type="button">Approve deletion</button><button class="ghost" id="keepIt" type="button">Keep</button></div>`
      : '<p class="sub">Asking puts the learner in “Waiting for your approval”. Nothing is deleted until you approve; after approval it stays restorable for ' + trashDays + ' days.</p>'}
    ${l.stopped ? `<p class="sub">Sharing stopped on ${fmtTime(Math.floor(l.stopped / 1000))}: their phone sends nothing new.</p>` : ''}</div>
  </div>`;
  paint(box);
  // Chart: one series, one hue; hover or focus a day for its value.
  const chart = $('chart');
  chart.innerHTML = days.map((k, i) => { const v = s.mins.get(k) || 0; return `<div class="col" tabindex="0" data-k="${k}" data-v="${Math.round(v / 60)}"><i data-h="${(v / max * 100).toFixed(1)}"></i>${(days.length - 1 - i) % 7 === 0 ? `<em>${fmtDay(k)}</em>` : ''}</div>`; }).join('');
  chart.querySelectorAll('i').forEach(i => { i.style.height = i.dataset.h + '%'; });
  const tip = document.createElement('div'); tip.className = 'tip'; tip.hidden = true; chart.appendChild(tip);
  const showTip = c => { tip.textContent = `${fmtDay(c.dataset.k)}: ${c.dataset.v} min`; tip.style.left = (c.offsetLeft + c.offsetWidth / 2) + 'px'; tip.style.top = '0px'; tip.hidden = false; };
  chart.querySelectorAll('.col').forEach(c => { c.onmouseenter = c.onfocus = () => showTip(c); c.onmouseleave = c.onblur = () => { tip.hidden = true; }; });
  box.querySelector('.kpis').innerHTML = `<div class="kpi"><b>${s.fin}</b><span>lessons done</span></div><div class="kpi"><b>${s.min7}</b><span>min this week</span></div><div class="kpi"><b>${s.activeDays30}</b><span>active days (30)</span></div>`;

  $('back').onclick = () => renderList();
  $('rename').onclick = async () => { await api('', { op: 'rename', id: l.id, name: $('newName').value }); status('Name saved. The phone picks it up next time it is online.'); await load(); openLearner(l.id); };
  $('hide').onclick = async () => { await api('', { op: 'hide', id: l.id, hidden: !l.hidden }); await load(); };
  if ($('del')) $('del').onclick = async () => { await api('', { op: 'delete', id: l.id }); status('Deletion asked. Approve it under “Waiting for your approval”.'); await load(); };
  if ($('approve')) $('approve').onclick = () => approve(l.id);
  if ($('keepIt')) $('keepIt').onclick = () => keep(l.id);
  $('mkRestore').onclick = async () => {
    const r = await api('', { op: 'restore', id: l.id });
    const rb = $('restoreBox');
    rb.innerHTML = `${self.AksharQR?.svg(r.link) || ''}<code>${esc(r.link)}</code><div class="row"><button type="button" id="copyLink">Copy link</button>${navigator.share ? '<button type="button" id="shareLink">Share</button>' : ''}</div>`;
    $('copyLink').onclick = () => navigator.clipboard.writeText(r.link).then(() => status('Link copied.'));
    if (navigator.share) $('shareLink').onclick = () => navigator.share({ url: r.link }).catch(() => {});
  };
  window.scrollTo(0, 0);
}

// A real form, so phones and password managers offer to save and fill the key.
$('loginForm').addEventListener('submit', e => { e.preventDefault(); unlock(); });
$('logout').onclick = signOut;
$('reload').onclick = open;
$('showHidden').onchange = renderList;
open();
}
