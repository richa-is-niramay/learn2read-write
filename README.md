# अक्षर – पढ़ना सीखें (Akshar)

A very simple, voice-first app that helps adults who never went to school learn to read and write Hindi (Devanagari). Every step is spoken, so the learner never has to read an instruction. The prompts use a friendly Haryanvi tone for the first learners in Haridwar.

It is a Progressive Web App (PWA): open the link once, add it to the home screen, and from then on it opens from an icon and works with no internet.

## What is inside

| File | What it does |
| --- | --- |
| `index.html` | The page. Strict Content-Security-Policy: only files from this site can load. |
| `js/app.js` | Lessons, voice, progress, install button, offline update logic. |
| `css/app.css` | Styles. |
| `sw.js` | Service worker: saves every file on the phone so the app works offline. |
| `manifest.webmanifest` | App name, icon and colours used when it is installed. |
| `fonts/` | Baloo 2, served from this site (SIL Open Font License, see `fonts/OFL.txt`). |
| `icons/` | App icons, including a maskable icon for Android. |

The whole app is about 250 KB, downloaded once.

## Lessons

- Lesson 1: letters क घ ब म with pictures (केला, घर, बस, मछली), ending with reading a bus-stop sign.
- Lesson 2: the आ matra and blending syllables into words (चाय, ताला, माला, कार), typing on a big simple keyboard, ending with reading a dhaba sign.

Mistakes only fade the wrong option and replay the prompt. Progress resumes where the learner left off.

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
- Nothing leaves the device. Only the star count and lesson position are stored, in the browser's `localStorage` under the key `akshar1`.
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
