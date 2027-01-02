# Technical architecture

_Last updated: 2027-01-02 (service worker `akshar-v25`). Keep this file current: see [CONTRIBUTING.md](../CONTRIBUTING.md)._

## In one picture

```
 Learner's phone (offline-first)                          Vercel (team-true-education)
 ┌───────────────────────────────────┐                    ┌──────────────────────────────────┐
 │ index.html + js/app.js + css      │                    │ Static files (no build step)      │
 │  lessons, voice (phone TTS),      │   first visit /    │  served from main, security       │
 │  journey map, typing, consent     │◄── updates ────────┤  headers from vercel.json         │
 │                                   │                    │                                  │
 │ sw.js: caches every file          │                    │ Vercel Functions, region bom1     │
 │  (cache-first, versioned)         │  POST /api/sync    │  api/sync.js     progress+events  │
 │                                   ├── only if the ────►│  api/restore.js  new-phone link   │
 │ localStorage: progress, learners, │   learner agreed   │  api/forget.js   stop on "no"     │
 │  unsent event queue               │                    │  api/admin.js    dashboard API    │
 └───────────────────────────────────┘                    │        │                         │
                                                          │        ▼                         │
 Teacher's browser                                        │ Private Vercel Blob store         │
 ┌───────────────────────────────────┐  X-Admin-Key       │  learn2read-progress (bom1)       │
 │ /admin (admin/index.html, .js)    ├───────────────────►│  prod/… and preview/… kept apart  │
 └───────────────────────────────────┘                    └──────────────────────────────────┘
```

The app is a **Progressive Web App**: plain HTML, CSS and JavaScript with no framework and no build step. Everything a learner needs runs on the phone. The server exists only so progress is never lost and so the teacher can see where lessons are hard, and it is used only for learners who agreed.

## Repository layout

| Path | Role |
| --- | --- |
| `index.html` | App shell. Strict CSP meta tag; no inline script or style. |
| `js/app.js` | The whole app (about 1,000 lines): inline SVG pictures, lesson content and step helpers, voice, journey map, skip-ahead check, progress, learner profiles, consent, quiet sync, event tracking, install prompt, update logic. |
| `js/cards.js` | Read-and-reveal cards (data only, loaded before `app.js`). Records point to cards by position: only add at the end. |
| `js/qr.js` | Small QR encoder written for this app, used by the dashboard for restore links. |
| `css/app.css`, `css/doc.css` | App styles; `doc.css` styles the privacy page. |
| `privacy.html` | Privacy notice in Hindi and English. |
| `sw.js` | Service worker. `VERSION` names the cache; `ASSETS` lists every file the phone keeps. |
| `manifest.webmanifest`, `icons/` | Install name, colours and icons (including maskable). |
| `fonts/` | Self-hosted Baloo 2 (SIL OFL 1.1). |
| `api/` | Vercel Functions. `_lib.js` (not a route) holds validation, storage and auth helpers. |
| `admin/` | Teacher dashboard page, script and styles. `admin/words.json` names the letter or word each lesson screen teaches. It is made by `tools/words.mjs` from `js/app.js`, and `npm test` checks that it is current. |
| `tools/` | `words.mjs`, which regenerates `admin/words.json` after lesson changes, and `results.mjs`, which prints learners' results without names from `/api/results`. |
| `test/` | `node --test` server checks and a local server with an in-memory Blob mock. Not deployed (`.vercelignore`). |
| `vercel.json` | Security headers, `no-cache` for `sw.js`, `no-store`/`noindex` for `/admin` and `/api`, region `bom1`, 10 s function limit. |
| `docs/` | These documents. Not deployed. |

## Front end

- **Screens:** consent → name → journey map → lesson steps → lesson end. The two-people button in the header (map only) opens `add` (the spoken "will someone else learn here?" question) while there is one learner, and `who` (the list, with + leading to `add`) once there are more. The learner's own circle opens `me` (change name, change the sharing answer).
- **Adding a learner:** nothing is created or switched before "yes" on `add`. `addLearner()` then saves the current learner, adds a profile with its own storage key and opens the sharing question. The home and back buttons lead from there to the list of names. A profile left unused by a mistaken yes (no name, no answer, no progress) is used for the next new learner, so they do not pile up; no profile is ever deleted. At most 12 (`MAXP`).
- **Lessons are data.** Each lesson in the `LESSONS` array has `steps`, a map icon and picture, a spoken "done" line, and a `practice()` generator for the skip-ahead check; "one more round" calls `morePractice(n)`, which mixes 2 steps from earlier finished lessons into it. Steps are plain objects with a type `t`: `intro`, `choose`, `matra`, `build`, `type`, `end` (plus `checkstart`/`checkend` for the skip-ahead check). Helpers build them; see [lesson-authoring.md](lesson-authoring.md).
- **Cards and wall:** two side screens opened from the map (`screen` = `cards` or `wall`, `state.step` = -1). A set holds up to 10 least-read cards from finished lessons, about 4 of them useful ones; the button appears once 5 cards are open. The wall lists words from lesson progress (`readable()`), so nothing extra is stored.
- **Voice:** the phone's own `speechSynthesis` with a Hindi voice, falling back to romanised Hindi on an English voice. Every spoken line is a pair `[hindi, romanised]`. Taught letters and syllables are spoken alone at rate 0.5 (letters are sent as कअ / "kah" so voices do not clip them), with an 800 ms pause after a letter and 300 ms between lines; ordinary talk runs at 0.82. Sets `HI_SYL`, `ROMAN_LETTERS` and `NOT_SYL` decide what counts as a letter.
- **Errorless learning:** a wrong choice fades and the hint replays. After 9 seconds idle the prompt replays.
- **Journey map:** lessons unlock in order; 3 "coming soon" stops show the road ahead. Tapping the next locked stop starts a 6-question skip-ahead check (at most 1 wrong first try passes).

## Data on the phone

| `localStorage` key | Holds |
| --- | --- |
| `akshar-p` | Learner list: id, name, colour, consent flag `ok`, `ask2`, server id `sid` and secret `tok`. |
| `akshar1` | First learner's progress (kept from before multi-learner, so old phones keep their progress). |
| `akshar1:<pid>` | Other learners' progress. |
| `akshar-q:<pid>` | Unsent learning events (capped). |
| `akshar-m:<pid>` | Daily memory check schedule: the day of the last check, and for each word the day it was first reached, last checked and last first-tap result. Only scheduling; the answers themselves are events. |
| `akshar-s` | Nameless totals not yet sent, and whether this phone was counted once (no id). |

Progress (`v:2`): `stars`, `at` (resume step per lesson), `max` (furthest step), `fin` (finished flags), `day` (`last`, `streak`, `total`), `rd` (times each card was read; merged by keeping the higher count). The app also calls `navigator.storage.persist()` once a learner makes progress (not on Firefox).

## Offline and updates

- `sw.js` caches every file in `ASSETS` on install, all or nothing, and serves cache-first. Navigation falls back to `index.html`. `/api/` and `/admin` always go to the network.
- `sw.js` is served `no-cache`, so phones see a new version quickly. The page checks for updates whenever it comes to the front (at most every 10 minutes) and every 30 minutes while open.
- A waiting update is switched on only on the home map or when the app is hidden; progress is saved first and an open lesson reopens at the same screen.
- **Rule:** when any served file changes, bump `VERSION` in `sw.js` and `APP_V` in `js/app.js` to the same value, and add new files to `ASSETS`. Details in [runbook.md](runbook.md).

## Server

All functions use the Web `Request`/`Response` API, run in Mumbai (`bom1`) and share `api/_lib.js`.

| Route | Who calls it | What it does |
| --- | --- | --- |
| `POST /api/sync` | Phone, in the background, only with consent | Creates the learner on first call (stores a hash of the phone's 256-bit secret), then merges progress (furthest wins), name (newest wins) and learning events. Returns the merged progress. Answers `410` if the learner was deleted (the phone then starts a new record, since the learner has said yes again). Sending again after "no" clears "sharing stopped" and the learner's own deletion request. |
| `POST /api/restore` | Phone opening a `#c=CODE` link | Swaps a one-time, 7-day restore code for the learner's data and a **new** secret, so the old phone stops working. |
| `POST /api/forget` | Phone, when the learner says "no" after "yes" | Since `akshar-v20`: deletes nothing. Marks the record "sharing stopped" and files a deletion request for the owner's approval. |
| `POST /api/stats` | Phone, in the background, from every phone | Nameless items (`p` phone once, `f` lesson finished, `b` left mid-lesson, `k` skip-ahead check, `c` card set finished, `e` error). No id, name or time; each call only adds to `<env>/stats/totals.json`. |
| `GET /api/results` | The owner's AI assistant, with `RESULTS_KEY` in `X-Results-Key` | Read-only results without names, for planning lessons: a code per learner, lessons finished, per-screen first tap, right/wrong counts and typical time, memory checks, active days (no clock times). Leaves out hidden learners and those who stopped sharing or have a deletion request. No other method, and it never writes. |
| `GET/POST /api/admin` | Dashboard, signed in | `login` (key in `X-Admin-Key`, sets the pass cookie) and `logout`. List learners (last 30 days of events), one learner, rename, hide, make restore link, `op=stats` totals (hidden until 5 phones), deletion requests: `delete` (ask), `approve` (to trash), `keep` (turn down), `op=trash`, `untrash`. Opening the list files a request for learners not seen for 2 years, never approves a request by itself (owner's choice; `DELETE_WAIT_DAYS` can switch that on), and removes trash older than 30 days. |

**Storage layout** (private Vercel Blob store `learn2read-progress`):

- `<env>/learners/<id>.json` — token hash, name, colour, progress, events, app version.
- `<env>/restore/<hash>.json` — one-time restore code, deleted on use.
- `<env>/gone/<id>` — deletion marker.
- `<env>/history/<id>/<first time>-<hash>.json` — older learning events, 1,000 per file, moved out once the record holds 5,000 (record keeps the newest 4,000). Named by content, so a retried save writes the same file.
- `<env>/trash/<id>.json` — approved deletion: record and whole history, kept 30 days for "Bring back".
- `<env>` is `prod` on the live site and `preview` everywhere else.

**Saving a record:** take the ETag from the Blob API (`head`), read the content, change it, then write only if the record is unchanged (ETag check); three tries, then 409 and the phone keeps its queue. The download's own ETag is not used, because a compressed answer carries a weak one that never matched, and every update to a record over about 1 KB failed with 409 until 2026-12-26. Never saved without the check.

**Sync timing:** on open, after each lesson, when the app is hidden, and at most every 5 minutes while learning. Offline, up to 2,000 events wait in the queue and are sent in batches, one after another, once there is internet.

**Learning events** are short arrays `[time, kind, …numbers]`. Kinds: `o` open (installed?, voice, learner count), `ls`/`le` lesson start/end, `a` answer (lesson, step, right/wrong, ms, mode), `h` hear again, `i` 9-second idle, `q` quit mid-lesson, `bg` app hidden mid-lesson, `cs`/`ce` skip-ahead check start/end, `pe` practice end, `cr` card read (card, words tapped for help, ms), `cf` card set finished, `m` daily memory check answer (lesson and step where the word is taught, first tap right/wrong, ms), `mf` memory check finished (right, asked), `sw` learner switch, `e` app error (≤160 chars), `n` restored on a new phone. Nothing is trimmed: the record keeps the newest 4,000 and older ones move to history files (one learner page loads them all). The phone keeps up to 10,000 unsent events (about 400 KB); a single event the server refuses as malformed is the only one dropped.

## Security

- CSP `default-src 'self'` everywhere (app, privacy page, dashboard): no inline script, no outside resources, `frame-ancestors 'none'`. Other headers: `nosniff`, `no-referrer`, a Permissions-Policy that turns off camera, microphone, location, payment and USB, and `Cross-Origin-Opener-Policy: same-origin`.
- Server input: JSON only, 48 KB limit, same-origin `Origin` check, every field validated and clamped (`cleanProg`, `cleanName`, `cleanEvents`); anything unexpected is dropped.
- Secrets: the phone's token is 32 random bytes; only its SHA-256 is stored and compared in constant time. The token hash never leaves the server. Restore codes are ~50 bits, single use, 7 days.
- Dashboard: `ADMIN_KEY` environment variable, sent once in a header (never a URL) to sign in, compared in constant time, never stored by the page. The browser then holds a pass cookie: an expiry time signed with `ADMIN_KEY` (HMAC-SHA256), `HttpOnly`, `Secure`, `SameSite=Strict`, only for `/api/admin`, 30 days or 12 hours. Nothing is kept on the server; rotating the key ends every pass. `/admin` and `/api` are `no-store` and `noindex`.
- Results without names: `RESULTS_KEY`, a separate key (32 characters or more, refused if equal to `ADMIN_KEY`), opens only `GET /api/results` and nothing on the dashboard. The assistant's cloud sessions never see its value: it is stored as a network secret and added to requests on the way out. No key set means the route is off.
- No cookies on learners' phones (the only cookie is the teacher's sign-in above), no accounts, analytics or third-party requests.

## Hosting

- Vercel project `learn2read-write` (team-true-education), production branch `main`, live at https://learn2read-write.vercel.app.
- Second address since 2027-01-02: https://learn2read-write.niramay.me serves the same production app. Its DNS is managed in GoDaddy: a `learn2read-write` CNAME to Vercel and a `_vercel` TXT record that proves ownership (keep both).
- **Do not redirect one address to the other yet.** Progress, consent, the upload key and the installed app are stored per web address, so a redirected learner would start from zero. See [decisions.md](decisions.md).
- Every push to `main` deploys production. Every pull request gets a preview link behind Vercel login (production has no login).
- Environment variables: `BLOB_READ_WRITE_TOKEN` (added when the store was connected), `ADMIN_KEY` (sensitive) and `RESULTS_KEY` (sensitive, optional). Values never go in the repository or these docs.
- Dependencies: only `@vercel/blob` 2.9.0 (with a `zod` override) for the functions. Node 20 or newer.

## Known limits and technical debt

- `js/app.js` is one large file with lesson content mixed into code. As lessons pass ~16, consider moving content to `js/lessons/*.js` data files (each added to `ASSETS`).
- Voice depends on the phone having a Hindi TTS voice; quality varies. Recorded audio is the long-term fix.
- No automated front-end tests; lessons are checked with a Playwright walk-through (see [runbook.md](runbook.md#testing)).
- Vercel Hobby runtime logs show only console output for about an hour.
- iPhone restore from a link is untested.

## Upload self-repair (since `akshar-v17`)

- Uploads carry at most 300 events and about 24 KB, so a queue of long error events can never exceed the server's 48 KB limit.
- If the server refuses a batch (`400`), that batch's events are dropped and progress is sent on the next try, so one bad batch cannot block all later uploads.
- If the server refuses the phone's key (`401`), a learner who said yes gets a fresh record within seconds instead of going silent while the screen shows sharing is on. (Before, the phone cleared its key and stopped sending for good.)
- Failed uploads are counted on the phone and reported once an upload works again, as learning event `sf` (days, tries, last answer; 0 = no connection). The dashboard timeline shows it.
- A phone sends its one nameless "phone" count on first open, not only after its first lesson or error.
- Since `akshar-v19`: a learner who said yes but has no server key (left behind by versions before `akshar-v17`, which cleared the key after a refused key and then stopped sending) gets a fresh key on the next upload attempt, so their full progress reaches the dashboard again as a new record. The old record stays as it was; hide or delete it on the dashboard.
- `api/sync.js` and `api/stats.js` write one log line per call with the outcome only (status, number of events or items, app version; never ids, names or progress), visible in Vercel runtime logs (1 hour on the Hobby plan).

