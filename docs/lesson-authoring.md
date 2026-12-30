# Lesson authoring guide

_Last updated: 2026-12-30. Keep this file current: see [CONTRIBUTING.md](../CONTRIBUTING.md)._

How to add the next lesson to `js/app.js` without breaking voice, progress or offline use. Read [lessons.md](lessons.md) first for what comes next.

## Teaching rules (from the curriculum)

1. **Usefulness decides the order.** Pick 3 to 5 new letters or signs that unlock the most daily-life words.
2. **Sound it out, then see it whole.** Every word is built part by part, then read whole, then found on a board.
3. **Real places.** End with boards the learner meets outside: bank, bus stand, shop, road, police station.
4. **No reading needed.** Every instruction is spoken. Do not show instruction text with untaught words.
5. **Adult respect, no scolding.** Praise lines from `PRAISE`; wrong answers fade and replay.
6. **About 20 to 25 screens**, 15 to 20 minutes.
7. **English side track:** 1 or 2 English street words per lesson, whole words in capitals, with the Hindi meaning spoken.

## Voice and wording

- Every spoken line is `[hindi, romanised]`. The romanised line is used when the phone has no Hindi voice, so write it as it should sound (`'Yo sai ka.'`).
- Spoken prompts use the Haryanvi tone already in use (राम राम जी, यो सै, कित सै, घणा बढ़िया, थम, आप for respect). On-screen text stays standard Hindi.
- **Taught syllables are spoken slowly as letters everywhere.** So:
  - Do not teach grammar words (की, के, से, को) as syllables, or every sentence that uses them slows down.
  - Avoid short prompts (3 words or fewer) that contain a taught syllable as an ordinary word.
  - If a syllable must stay at normal speed in sentences, add it to `NOT_SYL` (today: आ, पै, सो).
- Words with 3 or more parts get the `.eq.nowrap` class so they do not wrap on small phones.

## Building blocks

A lesson usually has these data arrays (use the next number, for example `L10L`, `SY10`, `W10`, `EN10`):

```js
const L10L=[{k:'ठ',st:'tha',w:'ठेला',wt:'thela',p:'cart'}, …];       // new letters: letter, sound, picture word, picture id
const SY10=[{k:'स्ट',st:'st'}, …];                                    // syllables to find by ear
const W10=[{w:'स्टेशन',wt:'station',p:'station',parts:[['स्टे','ste'],['श','sha'],['न','na']]}, …];
const EN10=[{w:'EXIT',say:'एग्ज़िट',sayR:'exit',hi:'बाहर',hiR:'baahar',p:'exit'}, …];
```

Step helpers (all return plain step objects):

| Helper | Screen |
| --- | --- |
| `introL(x)` | New letter with its picture word. |
| `l1Pic(x,set)` / `l1Find(x,set)` | See the letter, tap the picture / hear the letter, tap it. |
| `matraStep(a,m,r,mn,ar,rr,extra)` | A vowel sign joins a letter (`क` + `ा` → `का`). |
| `syFind(s,set)` | Hear a syllable, tap it. |
| `{t:'build',learn:'word',x,prompt}` | Build a word part by part. |
| `wRead(x,set)` | Read a word, tap its picture. |
| `typeStep(x,seq,hint,keys)` | Type the word on a 6-key pad. |
| `enIntro(x)` / `enRead(x,set)` | English whole word. |
| `signStep(x,set,cls,tap,prompt,after)` | Read a board. `cls`: `stall`, `bank`, `road`, `rail` (yellow station board), `hosp`, `en`, `form`, `warn`, `sm` (all listed in `SIGNCLS`). |
| `wordSteps(arr,set)` | Build + read steps for every word in `arr`. |
| `earWord(x,set,prompt,after)` | Hear a word, tap it among written words (bus boards, place names). |
| `numStep(text,opts,ok,prompt,after)` | Read a board with numbers (address, dose), tap the right number. Options longer than 3 characters get wide buttons. |
| `boardStep(text,x,set,cls,tap,prompt,after)` | A board that says more than the word (`पिता का नाम`, `कृपया धीरे चलें`); tap the picture of `x`. `cls` adds `form` (dashed form box) and `warn` (yellow warning). |
| `quietRead(x,set)` | Read without sound: a picture and its word among 3 look-alike written words from `set`, nothing spoken before the answer (like the memory check). |
| `rvSignOf(set)(x,cls)` | Review board for any word list; `rvOld` uses the half-letter and र-join words of lessons 10 and 11. End new lessons with two `rvOld` boards. |

`matraStep` also teaches joins: `matraStep('स','्','स्',…)` for the half letter, `matraStep('प','्र','प्र',…)` for र under a letter, `matraStep('र्','म','र्म',…)` for र on top. Long words (6 or more wide letters) get a smaller font automatically (`isLong`).

Then add the lesson to `LESSONS` with `steps`, `icon` (short text for the map stop), `pic`, a spoken `done` line and a `practice()` that returns 6 shuffled steps from that lesson only (the skip-ahead check uses it). "One more round" uses `morePractice(n)`, which adds 2 steps from earlier finished lessons.

## Reading cards (`js/cards.js`)

- One line per card: `[lesson, text, roman, picture, line after the picture, roman, useful]`. The comment at the top of the file explains each part.
- **Only add cards at the end.** Learners' records point to a card by its position.
- Use only letters taught by that lesson, 2 to 6 words, and the same number of words in the roman line. `npm test` checks all of this.
- Keep the humour adult and kind. Mark cards about money, bills, banks or the road as useful (`1`). Never remind learners of shame.
- Add about 5 cards with each new lesson, and add its letters to `taught` in `test/lib.test.js`.

## Checklist for a new lesson

1. Draw any new pictures as inline SVG in `PIC` (no outside images; keep them small).
2. Add the arrays and steps. Add new `SY*`/`W*` arrays to `ALLSY`/`ALLW`, and the new letter array to `ROMAN_LETTERS`, so the voice slows down for them.
3. Add the lesson to `LESSONS`. The map, progress and skip-ahead check pick it up automatically. Run `node tools/words.mjs` so the dashboard's "Words from lessons" knows the new screens (`npm test` fails until `admin/words.json` is current). Do this after any change to lesson steps, because the list is matched by screen number.
4. Bump `VERSION` in `sw.js` and `APP_V` in `js/app.js` to the same new value.
5. Test (see [runbook.md](runbook.md#testing)): walk every screen on a phone-sized viewport, check spoken lines, check that earlier lessons still sound right.
6. Update the docs: [lessons.md](lessons.md), [changelog.md](changelog.md), the README lesson list, and [architecture.md](architecture.md) if a new step type or helper was added.
7. Open a PR. Merging to `main` deploys to learners, so merge only when the project owner says so.

## Joined letters tips (used in lessons 10 to 13)

- Devanagari joins (स्ट, स्प, प्र, ट्र) are best taught as "half letter + full letter". Show the half form next to the full letter first.
- Split build parts where a reader would pause: स्टे-श-न, अ-स्प-ता-ल, प्र-वे-श.
- Check that the phone voice reads each joined syllable correctly on its own; some voices misread a lone half letter. Give it the full syllable instead.

## Daily memory check

Every word taught with `wordSteps` (a `build` step with `learn:'word'`) can come back in the daily memory check: a picture, 3 look-alike written words, no sound, first tap recorded. So each word needs its own picture, and two words in the same lesson should not share a picture. Nothing else is needed; the check finds words by itself.

