# पढ़ना लिखना सीखें (Akshar)

A very simple, voice-first app that helps adults who never went to school learn to read and write Hindi (Devanagari). Every step is spoken, so the learner never has to read an instruction. The prompts use a friendly Haryanvi tone for the first learners in Haridwar.

It is a Progressive Web App (PWA): open the link once, add it to the home screen, and from then on it opens from an icon and works with no internet.

## Documentation

Goals, architecture, lesson status, runbook, privacy record and decision log are in [`docs/`](docs/README.md). Every change keeps them current: see [CONTRIBUTING.md](CONTRIBUTING.md).

## What is inside

| File | What it does |
| --- | --- |
| `index.html` | The page. Strict Content-Security-Policy: only files from this site can load. |
| `js/app.js` | Lessons, voice, journey map, progress, learners on a shared phone, consent, quiet backup, learning events, install button, offline update logic. |
| `js/cards.js` | Read-and-reveal cards: short lines to read, then a picture. |
| `js/qr.js` | Small QR code maker written for this app (no outside library), used for restore links on the teacher dashboard. |
| `privacy.html` | Privacy notice in Hindi and English (what is kept, why, where, how long, how to say no or delete). |
| `api/` | Small Vercel Functions: `sync`, `restore`, `forget`, `stats`, `admin`, `results`. `_lib.js` holds the shared checks and storage code. |
| `admin/` | The teacher dashboard at `/admin/` (needs the dashboard key). |
| `docs/` | Project documentation (not deployed). |
| `test/` | `npm test` for the server checks; `test/server.js` runs the whole app locally with in-memory storage. Not deployed. |
| `css/app.css` | Styles. |
| `sw.js` | Service worker: saves every file on the phone so the app works offline. |
| `manifest.webmanifest` | App name, icon and colours used when it is installed. |
| `fonts/` | Baloo 2, served from this site (SIL Open Font License, see `fonts/OFL.txt`). |
| `icons/` | App icons, including a maskable icon for Android. |

The whole app is about 250 KB, downloaded once.

## Lessons

- Lesson 1: letters क घ ब म with pictures (केला, घर, बस, मछली), ending with reading a bus-stop sign.
- Lesson 2: the आ matra and blending syllables into words (चाय, ताला, माला, कार), typing on a big simple keyboard, ending with reading a dhaba sign.
- Lesson 3: money words (curriculum week 3). New letters न प द ख with pictures (नोट, पानी, दवा, खाना), then नाम, दाम, खाता, पता built from syllables, typing नाम and खाता, ending with reading the खाता counter board at a bank.
- Lesson 4: ज ह ग व, then जमा, आज, वापस, गाना; English ATM; a U-turn sign and a bank जमा counter.
- Lesson 5: ट ड and the ि ी signs, then बिल, टिकट, दिन, सीट; English OTP ("never share it"); a bus-stand टिकट counter.
- Lesson 6: श फ and the ु ू signs, then दुकान, रुपया, पुल, फूल; English OPEN and CLOSED; a दुकान board.
- Lesson 7: भ छ, the े ै signs and the bindi ं, then बैंक, पैसा, बंद, रेल; English BANK and PIN; a bank board and a बंद shutter.
- Lesson 8: थ ध ड़ and the ो ौ signs, then सड़क, गाड़ी, चौक, थाना; English STOP and POLICE; a थाना board and a चौक road sign.
- Lesson 9: a walk through the market. No new letters: 12 Hindi boards and 8 English boards from lessons 1 to 8, mixed.
- Lesson 10: half letters (स्ट स्प स्त स्क) with ठ ढ अ, then स्टेशन, अस्पताल, रास्ता, स्कूल; English HOSPITAL and TOILET; a railway station board and a hospital board.
- Lesson 11: र in joins (प्र ट्र र्म), then प्रवेश, निकास, ट्रेन, धर्मशाला, शौचालय; English ENTRY and EXIT; entry, exit and toilet boards.
- Lesson 12: झ ष and the dot under ज (ज़), then गली, मकान, बाएं, दाएं, बाज़ार; reading house and lane numbers; finding the right bus board (हरिद्वार, ऋषिकेश, देहरादून) by ear; English ONE WAY and NO PARKING.
- Lesson 13: medicine labels: त्र and श्री, then गोली, सुबह, शाम, रात, मात्रा, ठंडा; how many tablets a day; English EXP and MRP.
- Lesson 14: a travel review: 14 boards from lessons 10 to 13, English boards, a bus board, an address and a dose.
- Lesson 15: forms: क्ष, then पिता, जन्म, तिथि, हस्ताक्षर, फ़ोन; which box of a form asks for what; English NAME and DATE.
- Lesson 16: driver papers and the road: इ and ृ, then कृपया, लाइसेंस, बीमा, चालान, टोल, पार्किंग; कृपया धीरे चलें; English PARKING and SLOW.
- Lesson 17: the bank app, practice only: भुगतान, राशि, भेजें, सफल, विफल, शेष; reading the amount and the balance; English UPI and PIN.
- Lesson 18: warnings and safe messages: सावधान, ख़तरा, बिजली, ज़हर, हिलाएं, बच्चों; a bank SMS; English OTP and DANGER.
- Lesson 19: a review of lessons 15 to 18 with the hardest words from lessons 10 to 13.
- Lessons 20 to 22: revision of the hardest words (half letters, र joins, medicine labels, forgotten words), with reading without sound.
- Daily memory check: before the first lesson of a day, 5 words from earlier days, picture to written word, no sound.

"One more round" at the end of a lesson mixes 2 questions from earlier finished lessons into the 6, so long sessions keep revisiting old words.

Mistakes only fade the wrong option and replay the prompt.

**Skip ahead:** if a lesson feels easy, tap the next (locked) stop on the map. A short spoken check of 6 questions from the current lesson starts. At most 1 wrong first try marks the current lesson done and opens the next one; otherwise the learner goes back to where they were, with no scolding. Only the very next lesson can be opened this way, so no letters are skipped unseen.

## Journey map and saved progress

- **Home is a journey map:** a winding road of lesson stops. A finished stop has a green tick, today's stop glows, later stops are locked (a lesson opens when the one before it is finished). A started lesson shows a small progress bar. Tapping a finished stop replays it.
- **Inside a lesson:** a back arrow (bottom left) goes to the previous screen; the forward arrow goes ahead once a screen is done, or straight away on any screen already seen. Replaying a finished lesson lets the learner page through all of it. The phone's own back button returns to the map.
- **Resume:** every step is saved on the phone as it happens. Opening a lesson again continues exactly where the learner stopped, and the voice says so.
- **Cards, wall and days:** three buttons stay at the top of the map. *Cards* opens a set of 10 short lines to read; a swipe or tap reveals the picture. *Wall* shows every word the learner can read now. *Days* shows learning days in total, which never go back to zero, and says the counts aloud. Coming back after a gap gets a warm welcome.
- **Keeping data safe:** once the learner makes progress the app asks the browser to keep its data even when the phone is low on space (`navigator.storage.persist()`; skipped on Firefox, which would show a permission box).
- **Never lose progress, no chores for the learner:** if the learner agrees (see below), the app quietly copies their name, progress and learning events to a private store whenever there is internet: on opening, every few minutes while learning, after each lesson and when the app is put away. Offline it simply waits. The learner never signs in and never sees a backup step. What comes back is merged in, keeping the furthest progress of each lesson.
- **New phone:** on the teacher dashboard, open the learner and tap *Make restore link*. It gives a one-time link and QR code (valid 7 days). Opening it on the new phone brings the learner's progress back; the old phone's key stops working. Old `#r=` backup links from earlier versions still work when opened.

## Learners, names and consent

- **Several learners:** each person who opens the link on their own phone is a separate learner. To share a phone, tap the blue two-people button at the top of the map. With one learner it asks aloud "Is someone else going to learn on this phone?"; only a green tick adds a new learner, who then answers the sharing question and types a name. With two or more, it opens *who is learning*: tap a name to switch, or + to add another (up to 12). Everyone's progress stays separate. No passwords.
- **Consent first (DPDP Act, India):** on first open (and once for learners who already used the app before this update), a spoken screen explains in Haryanvi Hindi that the name and progress are kept safely online so nothing is lost, that the teacher can see where they get stuck, that no phone number or location is taken, and that it is for people 18 and over. Green tick = yes, red cross = no. With no, everything still works and stays on the phone only. To change the answer, tap your own coloured circle on the map, then the shield button. Saying no after yes stops sending and files a deletion request for the teacher to approve; nothing is erased by the tap itself.
- **Name:** after the consent screen the learner (or a helper) can type a first name or nickname and pick a colour, or skip. The map then says “<name>, आज क्या सीखा?” and the greeting is spoken with the name. The teacher can also fix the name from the dashboard.

## Teacher dashboard (`/admin/`)

- Open `https://learn2read-write.vercel.app/admin` and type the dashboard key (the `ADMIN_KEY` environment variable on Vercel; change it there to lock out an old key). The browser then stays signed in for 30 days (turn that off on a shared device); the key itself is not stored by the page.
- Shows every learner who agreed: lessons done, minutes per day (India time), streak, which screens cause wrong answers, slow answers, “hear again” taps, 9-second stalls and early exits, recent activity, app errors, and whether the phone has a Hindi voice.
- Manage: fix a name, make a restore link for a new phone, hide a learner from the list, or delete all their data when they ask.

## Data kept on the server

- One private Vercel Blob store in Mumbai (`learn2read-progress`, region bom1, private access). Nothing is public; only the server functions read or write it.
- Per learner: random id, a hash of the phone's secret key, name, colour, progress, app version and learning events (small numbers like lesson, screen, right/wrong, milliseconds; app error messages up to 160 characters). Events older than 180 days are dropped; learners not seen for 2 years are deleted when the dashboard is opened.
- Not collected: phone number, location, contacts, voice, photos, cookies, third-party trackers.
- Live site and previews keep their data apart (`prod/` and `preview/`).
- Cost: well inside Vercel's free Blob allowance for a handful of learners (each sync is one read and one write, at most every 5 minutes while learning).

## Installing on a phone

- **Android (Chrome):** a pulsing phone button appears on the home screen of the app. Tapping it opens Android's own install prompt. If the browser cannot show that prompt, the button opens a picture guide with voice (⋮ menu → Add to home screen / Install).
- **iPhone (Safari):** the same button opens a picture guide with voice (Share → Add to Home Screen → Add).
- Once installed, the button disappears when the app is opened from its icon.

## Offline and updates

- On first visit the service worker downloads every file. After that the app opens with no network at all.
- Voice uses the phone's own text-to-speech (Hindi). On Android it works offline once the Hindi voice is downloaded under Settings → Text-to-speech.
- **Updates:** when a new version is published, the phone downloads it quietly in the background (it looks each time the app comes to the front, at most every 10 minutes, and every 30 minutes while open). It is switched on while the learner is on the home map, or the moment the app is put away (phones keep apps open for days, so waiting for a restart is not enough). Progress is saved first, and a lesson that was open reopens at the same screen.
- **When you change any file, bump `VERSION` in `sw.js`** (for example `akshar-v1` → `akshar-v2`) and the same value in `APP_V` in `js/app.js`. If you add a new file, also add it to `ASSETS` in `sw.js`. `/api/` and `/admin/` are never served from the phone's saved copy.

## Privacy and security

- No accounts, no ads, no third-party scripts or requests (the font is self-hosted). Learning events go only to this site's own server, and only for learners who agreed.
- Progress is always saved on the phone first (`localStorage` key `akshar1` for the first learner, `akshar1:<id>` for others, learner list in `akshar-p`, unsent events in `akshar-q:<id>`).
- Every value from a phone is checked on the server and anything unexpected is dropped. Request bodies are limited to 48 KB and must come from this site.
- Each learner's phone holds a random 256-bit key; the server stores only its hash. Restore codes are single use and expire in 7 days. The dashboard key travels in an `X-Admin-Key` header once, at sign-in, and is compared in constant time; after that a signed cookie that scripts cannot read keeps the teacher signed in.
- Content-Security-Policy blocks inline scripts and any outside resources, on the app, the privacy page and the dashboard.

## Run locally

```sh
npm install
npm test                                   # server checks
ADMIN_KEY=any-local-key-of-20-chars node --import ./test/register.js test/server.js
# open http://localhost:8787 (app) and http://localhost:8787/admin/ (dashboard); storage is in memory
```

Service workers need `https` or `localhost`. A plain static server (`python3 -m http.server`) still runs the app offline-only; the quiet backup just waits.

## Publishing (shareable link)

Hosted on **Vercel** (team-true-education): every merge to `main` deploys the live link, and every pull request gets its own preview link. `vercel.json` adds security headers (no framing, no sniffing, no referrer, camera and microphone off) and makes sure phones always check for a new `sw.js`. There is no build step for the app; Vercel installs `@vercel/blob` for the functions in `api/`, which run in Mumbai (`bom1`). The functions need `BLOB_READ_WRITE_TOKEN` (added by Vercel when the store was connected) and `ADMIN_KEY`.

Any other static host can serve the app offline-only (no backup or dashboard). With GitHub Pages: repository Settings → Pages → Deploy from a branch → `main` / root. The link will be `https://<owner>.github.io/learn2read-write/`. All paths are relative, so the app works from that sub-folder.

## Later: Play Store app

The manifest and icons are ready for wrapping as an Android app with a Trusted Web Activity (for example with Bubblewrap). That step needs the app on a domain where `/.well-known/assetlinks.json` can be served at the root, so a custom domain (or a `<owner>.github.io` user site) is needed then.

## Credits

- Font: [Baloo 2](https://github.com/EkType/Baloo2) by Ek Type, SIL Open Font License 1.1.
- Pictures and icons: drawn for this project as inline SVG.
