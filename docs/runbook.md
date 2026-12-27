# Runbook: run, test, deploy, fix

_Last updated: 2026-12-27. Keep this file current: see [CONTRIBUTING.md](../CONTRIBUTING.md)._

## Run locally

```sh
npm install
npm test                                   # server checks (node --test)
ADMIN_KEY=any-local-key-of-20-chars node --import ./test/register.js test/server.js
# app: http://localhost:8787   dashboard: http://localhost:8787/admin   storage: in memory
```

A plain static server (`python3 -m http.server`) also runs the app; the quiet backup just waits. Service workers need `https` or `localhost`.

## Testing

- **Server:** `npm test`.
- **Lessons:** walk every screen with Playwright on a phone viewport. To start inside the app without the consent screen, seed `localStorage`: `akshar-p` with a learner that has `ok:0` and `ask2:1`, and `akshar1` with earlier lessons in `fin`. Use forced clicks on map stops (they pulse). Listen to new spoken lines on a real Android phone with the Hindi voice installed.
- **Before merging anything user-facing:** test on a real low-cost Android phone if possible, offline as well as online.

## Deploy

- Pushing or merging to `main` deploys production on Vercel (https://learn2read-write.vercel.app). There is no build step.
- Every pull request gets a preview link. Previews need a Vercel login and keep their data under `preview/`, apart from real learners.
- **Merging to `main` reaches learners' phones. Merge only with the project owner's go-ahead for that PR.** Anything that starts collecting new data also needs the owner's explicit approval and an update to [privacy-and-consent.md](privacy-and-consent.md) and `privacy.html`.

## The service worker version rule

Phones run the copy saved by `sw.js`, not the live site. They only fetch new files when `sw.js` changes.

- When **any served file** changes (`index.html`, `js/`, `css/`, `privacy.html`, `manifest.webmanifest`, `fonts/`, `icons/`), bump `VERSION` in `sw.js` (for example `akshar-v15` → `akshar-v16`) **and** `APP_V` in `js/app.js` to the same value.
- A new file the app needs offline must be added to `ASSETS` in `sw.js`, or offline use breaks.
- Changes only to `docs/`, `README.md`, `test/`, `api/` or `admin/` do not need a bump (`/api` and `/admin` are never cached on phones).
- Updates switch on at the home map or when the app is hidden; nobody has to reinstall.
- Current version: `akshar-v18` (2026-12-25). Record each bump in [changelog.md](changelog.md).

## Environment variables (Vercel project settings)

| Name | Used by | Notes |
| --- | --- | --- |
| `BLOB_READ_WRITE_TOKEN` | `api/*` | Added by Vercel when the Blob store `learn2read-progress` was connected. |
| `ADMIN_KEY` | `api/admin.js` | Dashboard key, marked sensitive, set for production and preview. |

Never commit or paste these values into the repository, docs, issues or chats.

## Common tasks

**Rotate the dashboard key:** Vercel → project `learn2read-write` → Settings → Environment Variables → edit `ADMIN_KEY` (at least 20 random characters) → redeploy production. Old keys stop working and every signed-in device is signed out; share the new key privately.

**Sign in to the dashboard:** open `/admin`, let the password manager fill the key, leave "Keep me signed in" on (own device only). It lasts 30 days. *Sign out* ends it on that device.

**Signed-in phone or computer lost:** rotate the dashboard key (above). That is the only way to sign out a device you don't have.

**Roll back a bad release:** Vercel → Deployments → pick the last good production deployment → Promote / Instant Rollback. Then revert the bad commit on `main` with a new PR, and bump the service worker version again so phones that already took the bad version move forward.

**Learner lost or changed phone:** dashboard → learner → *Make restore link*. Send the link or show the QR. It works once, for 7 days, and the old phone stops syncing.

**Learner asks for their data to be deleted:** dashboard → learner → Ask to delete, then Approve under "Waiting for your approval" (or the learner says "no" on the consent screen, which files the request). Answer a learner's request within 90 days (DPDP); requests never expire on their own, so the dashboard marks them overdue. A mistaken approval can be undone for 30 days under "Deleted" → Bring back. Record nothing else about the request beyond what the law requires.

**Dashboard shows nobody:** most likely the learner said "no" to sharing. On the phone: avatar → shield button shows the current choice. Learners who said no once are asked a second time, then never again by themselves.

**Someone else wants to learn on the same phone:** lesson map → blue two-people button → green tick, then hand them the phone for the sharing question and their name. After a green tick by mistake: home button (or reopen the app), then tap your own name; nothing is lost.

**App not updating on a phone:** open the app and go to the home map, or close it fully once. Phones on `akshar-v10` or earlier needed one full close.

## Monitoring

- Vercel dashboard: deployments, function errors. On the Hobby plan, runtime logs show only console output for about an hour.
- Teacher dashboard: app errors (`e` events), app version per learner, whether the phone has a Hindi voice.

## Backups

- Code: GitHub. A git bundle and zip of an earlier version also live in the project's shared files.
- Learner data: only in the Blob store (and on each phone). There is no separate backup of the Blob store yet; consider a periodic export if the number of learners grows.
