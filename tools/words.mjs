// Writes admin/words.json: for each lesson screen, the letter or word it teaches, so the teacher dashboard can show
// which words a learner has read. Run after any lesson change:  node tools/words.mjs   (npm test checks it is current)
import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';

export function lessonWords(appSource) {
  const src = appSource.split('\n');
  const end = src.findIndex(l => l.startsWith("LESSONS.forEach(l=>l.steps.push({t:'end'}));"));
  if (end < 0) throw new Error('lesson list end not found in js/app.js');
  // Only the lesson definitions run (they touch nothing on the page); the rest of the app is left out.
  const code = src.slice(0, end + 1).join('\n') + '\nglobalThis.__L=LESSONS;}';
  const box = { Math, console };
  vm.runInNewContext(code, box);
  const CONS = /[\u0915-\u0939\u0958-\u095F\u0904-\u0914]/g;
  const kindOf = (w, s) => /[A-Za-z]/.test(w) ? 'en' : /\s/.test(w) || (w.match(CONS) || []).length >= 2 && !(s.t === 'matra' || /^.\u094D.?.?$/.test(w)) ? 'word' : 'letter';
  return box.__L.map(l => l.steps.map((s, i) => {
    const w = s.text || s.head?.text || s.x?.w || s.r || (s.head?.kind === 'ear' && typeof s.ok === 'string' ? s.ok : '');
    return w ? [i, w, kindOf(w, s)] : null;
  }).filter(Boolean));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const words = lessonWords(readFileSync(new URL('../js/app.js', import.meta.url), 'utf8'));
  writeFileSync(new URL('../admin/words.json', import.meta.url), JSON.stringify({ lessons: words }) + '\n');
  console.log('admin/words.json:', words.length, 'lessons');
}
