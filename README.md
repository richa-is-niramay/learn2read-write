# Lucky aaj kya seekha? (Akshar)

A very simple, voice-first app that helps adults who never went to school learn to read and write Hindi (Devanagari). Every step is spoken, so the learner never has to read an instruction. The prompts use a friendly Haryanvi tone for the first learners in Haridwar.

It is a Progressive Web App (PWA): open the link once, add it to the home screen, and from then on it opens from an icon and works with no internet.

## What is inside

| File | What it does |
| --- | --- |
| `index.html` | The page. Strict Content-Security-Policy: only files from this site can load. |
| `js/app.js` | Lessons, voice, journey map, progress, backup, install button, offline update logic. |
| `js/qr.js` | Small QR code maker written for this app (no outside library), used for the backup code. |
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

Mistakes only fade the wrong option and replay the prompt.

**Skip ahead:** if a lesson feels easy, tap the next (locked) stop on the map. A short spoken check of 6 questions from the current lesson starts. At most 1 wrong first try marks the current lesson done and opens the next one; otherwise the learner goes back to where they were, with no scolding. Only the very next lesson can be opened this way, so no letters are skipped unseen.

## Journey map and saved progress

- **Home is a journey map:** a winding road of lesson stops. A finished stop has a green tick, today's stop glows, later stops are locked (a lesson opens when the one before it is finished). A started lesson shows a small progress bar. Tapping a finished stop replays it.
- **Inside a lesson:** a back arrow (bottom left) goes to the previous screen; the forward arrow goes ahead once a screen is done, or straight away on any screen already seen. Replaying a finished lesson lets the learner page through all of it. The phone's own back button returns to the map.
- **Resume:** every step is saved on the phone as it happens. Opening a lesson again continues exactly where the learner stopped, and the voice says so.
- **Counts and streak:** the top of the map shows stars and the number of learning days in a row. Tapping it (and the home greeting) says aloud, for example, "थमनै 4 अक्षर अर 4 शब्द सीख लिए सैं" and "आज लगातार 3 दिन हो गए". A missed day simply starts the count again; there is no scolding.
- **Keeping data safe:** once the learner makes progress the app asks the browser to keep its data even when the phone is low on space (`navigator.storage.persist()`; skipped on Firefox, which would show a permission box).
- **Move to a new phone (no account):** the two-phones button on the map opens a QR code and a share button. The new phone's camera opens the code (or the learner taps the link sent to their own WhatsApp) and the progress is merged in, keeping the furthest progress of each lesson, so a restore never loses anything. The progress travels in the part of the link after `#`, which browsers never send to the server. Tested in Chromium; not yet tried on an iPhone, where a home-screen app keeps its data apart from Safari.

## Installing on a phone

- **Android (Chrome):** a pulsing phone button appears on the home screen of the app. Tapping it opens Android's own install prompt. If the browser cannot show that prompt, the button opens a picture guide with voice (⋮ menu → Add to home screen / Install).
- **iPhone (Safari):** the same button opens a picture guide with voice (Share → Add to Home Screen → Add).
- Once installed, the button disappears when the app is opened from its icon.

## Offline and updates

- On first visit the service worker downloads every file. After that the app opens with no network at all.
- Voice uses the phone's own text-to-speech (Hindi). On Android it works offline once the Hindi voice is downloaded under Settings → Text-to-speech.
- **Updates:** when a new version is published, the phone downloads it quietly in the background. It is switched on only while the learner is on the app's home screen, never in the middle of a lesson, and progress is saved first.
- **When you change any file, bump `VERSION` in `sw.js`** (for example `akshar-v1` → `akshar-v2`). If you add a new file, also add it to `ASSETS` in `sw.js`.

## Privacy and security

- No accounts, no analytics, no trackers, no ads, no third-party requests (the font is self-hosted).
- Nothing leaves the device. Only stars, lesson positions, finished lessons and learning-day counts are stored, in the browser's `localStorage` under the key `akshar1`. No names, phone numbers or other personal data are asked for or stored.
- The backup link holds only those numbers. When it is opened, every value is checked and anything unexpected is ignored.
- Content-Security-Policy blocks inline scripts and any outside resources.

## Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

Service workers need `https` or `localhost`.

## Publishing (shareable link)

Hosted on **Vercel** (team-true-education): every merge to `main` deploys the live link, and every pull request gets its own preview link. `vercel.json` adds security headers (no framing, no sniffing, no referrer, camera and microphone off) and makes sure phones always check for a new `sw.js`. There is no build step.

Any other static host works too. With GitHub Pages: repository Settings → Pages → Deploy from a branch → `main` / root. The link will be `https://<owner>.github.io/learn2read-write/`. All paths are relative, so the app works from that sub-folder.

## Later: Play Store app

The manifest and icons are ready for wrapping as an Android app with a Trusted Web Activity (for example with Bubblewrap). That step needs the app on a domain where `/.well-known/assetlinks.json` can be served at the root, so a custom domain (or a `<owner>.github.io` user site) is needed then.

## Credits

- Font: [Baloo 2](https://github.com/EkType/Baloo2) by Ek Type, SIL Open Font License 1.1.
- Pictures and icons: drawn for this project as inline SVG.
