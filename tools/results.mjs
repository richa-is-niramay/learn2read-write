// Prints learners' results (no names) with the words behind each screen, to plan the next lessons.
//   node tools/results.mjs          report        node tools/results.mjs --json   raw answer
// Run it from an up-to-date main: "all live lessons" is counted from admin/words.json in this checkout.
// In a cloud session the X-Results-Key header is added on the way out by a saved network secret, so the key is never
// visible here. Elsewhere set RESULTS_KEY. RESULTS_URL points it at another server (local tests).
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const PASS = 0.8, SLOW_MS = 15000; // the owner's rule: 4 of 5 in the latest finished memory check
export function report(d, lessons) {
  const word = new Map(lessons.flatMap((steps, l) => steps.map(([s, w]) => [l + ':' + s, w])));
  const nameOf = x => `${word.get(x.l + ':' + x.s) || 'no word'} (L${x.l + 1} screen ${x.s + 1})`;
  const out = [];
  if (d.unread) out.push(`WARNING: ${d.unread} record(s) could not be loaded, so this is incomplete.`);
  if (!d.learners.length) out.push('No learner is sharing results.');
  for (const r of d.learners) {
    const fin = new Set(r.finished), open = lessons.map((_, i) => i).filter(i => !fin.has(i));
    const done = r.checks.filter(c => c.score), last = done.at(-1), ok = !!last && last.score[1] > 0 && last.score[0] / last.score[1] >= PASS;
    out.push(`\n== Learner ${r.code} · last active ${r.lastDay || 'never'} · ${r.daysActive} active days · app ${r.app || '?'} · ${r.cardsRead} cards read · ${r.errors} app errors`);
    out.push(`Finished ${fin.size} of ${lessons.length} live lessons${open.length ? `; not finished: ${open.map(i => i + 1).join(', ')}` : ''}`);
    out.push(`Next set: ${!open.length && ok ? 'NEW' : 'REVISION'} (${open.length ? 'last set not finished' : 'all lessons finished'}; ${last ? `latest memory check ${last.score.join(' of ')} on ${last.day}` : 'no finished memory check yet'})`);
    out.push('First tap right, per lesson (guessing gets about 1 in 3):');
    for (const l of [...new Set(r.screens.map(x => x.l))]) {
      const xs = r.screens.filter(x => x.l === l && x.first !== null); if (!xs.length) continue;
      const n = xs.filter(x => x.first === 1).length;
      out.push(`  L${l + 1}: ${n} of ${xs.length} (${Math.round(n * 100 / xs.length)}%)`);
    }
    const hard = r.screens.map(x => ({ ...x, score: x.wrong * 3 + x.stuck * 2 + x.again + x.left * 3 + (x.ms > SLOW_MS ? 2 : 0) })).filter(x => x.score).sort((a, b) => b.score - a.score).slice(0, 20);
    if (hard.length) out.push('Hardest screens:', ...hard.map(x => `  ${nameOf(x)}: ${x.wrong} wrong, ${x.right} right${x.ms === null ? '' : `, ${(x.ms / 1000).toFixed(1)} s`}, heard again ${x.again}, stuck ${x.stuck}, left ${x.left}`));
    if (r.checks.length) out.push('Memory checks (newest first):', ...r.checks.slice(-14).reverse().map(c => `  ${c.day}: ${c.score ? c.score.join(' of ') : 'not finished'} · ${c.answers.map(a => `${word.get(a.l + ':' + a.s) || nameOf(a)} ${a.ok ? 'ok' : 'FORGOT'}`).join(', ')}`));
    const lastSeen = new Map(r.checks.flatMap(c => c.answers).map(a => [word.get(a.l + ':' + a.s) || nameOf(a), a.ok]));
    const forgot = [...lastSeen].filter(([, v]) => !v).map(([w]) => w);
    if (forgot.length) out.push(`Bring back: ${forgot.join(', ')}`);
  }
  return out.join('\n');
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const url = process.env.RESULTS_URL || 'https://learn2read-write.vercel.app/api/results';
  // curl follows the session's proxy, which Node's fetch does not. The header goes in on stdin, so it is not in the process list.
  let text;
  try {
    text = execFileSync('curl', ['-sS', '--max-time', '30', '-w', '\n%{http_code}', '-H', '@-', url], { encoding: 'utf8', maxBuffer: 64e6, input: `X-Results-Key: ${process.env.RESULTS_KEY || 'added-by-network-secret'}\n` });
  } catch { console.error('Results could not be read: no connection to the site (is its host allowed?).'); process.exit(1); }
  const cut = text.lastIndexOf('\n'), code = text.slice(cut + 1);
  if (code !== '200') { console.error(`Results could not be read: the server said ${code}${code === '401' ? ' (key missing or wrong)' : ''}.`); process.exit(1); }
  const d = JSON.parse(text.slice(0, cut));
  console.log(process.argv.includes('--json') ? JSON.stringify(d) : report(d, JSON.parse(readFileSync(new URL('../admin/words.json', import.meta.url), 'utf8')).lessons));
}
