# Privacy and consent record (DPDP Act)

_Last updated: 2026-12-25. Keep this file current: see [CONTRIBUTING.md](../CONTRIBUTING.md). This is an internal record, not legal advice; have a lawyer review it before the app is offered widely._

This file records what personal data the app processes, why, and how consent works, so every later change can be checked against India's Digital Personal Data Protection Act, 2023 (DPDP Act) and the DPDP Rules. The learner-facing notice is `privacy.html` (Hindi and English); the two must say the same thing.

## Summary

| | |
| --- | --- |
| Data fiduciary | The project owner (the teacher who gives learners the app). |
| Grievance contact | privacy@niramay.me (shown on `privacy.html`). |
| Data principals | Adult learners, 18 and over. The app says so on the consent screen and the privacy page. |
| Legal basis | Consent, asked before any personal data leaves the phone. Nameless totals (below) are designed not to be personal data and are sent from every phone, including where the learner said "no". |
| Where stored | Private Vercel Blob store `learn2read-progress`, Mumbai (bom1), India. |
| Processor | Vercel (hosting, functions, storage). |
| Who can see it | Only the holder of the dashboard key. Never sold or shared. |

## What is processed

**Nameless totals, from every phone** (since `akshar-v16`, owner's decision 2026-12-23):

| Data | Purpose | Kept |
| --- | --- | --- |
| Counts: lesson finished (lesson number), lesson left part-way (lesson, screen), skip-ahead check (lesson, passed or not), set of reading cards finished (since `akshar-v18`), app error (message ≤100 chars with links removed, lesson), and one "phone" count per phone | Plan new lessons and fix problems | Running totals only, in `<env>/stats/totals.json` |

- No id, name, time, app version or device detail is sent, and the server keeps nothing per request, so a total cannot be traced to one phone. The phone keeps an unsent list and an "already counted" flag in `localStorage` key `akshar-s`.
- The dashboard shows the totals only once at least 5 phones have reported (`STATS_MIN_PHONES`), because with one or two learners the totals would in practice describe a known person and so could be personal data.
- No backfill: only events after the phone updates to `akshar-v16` are counted.
- Also sent from phones where the learner answered "no" (`STATS_FROM_NO = true` in `js/app.js`), at the owner's decision on 2026-12-23, after being told that the earlier spoken "no" reply said their learning stays on the phone. The spoken "no" reply now says their name and learning stay on the phone, and `privacy.html` says the nameless counts are sent either way. Learners who said "no" before this version heard the older wording.
- Not shown to learners on screen, at the owner's request; described on `privacy.html`. **Have a lawyer confirm that these totals fall outside the DPDP Act, and the 5-phone threshold.**

**Only if the learner taps "yes":**

| Data | Purpose | Kept |
| --- | --- | --- |
| Name or nickname they type (optional), colour | Greet them, tell learners apart on the dashboard | While used; deleted after 2 years without use |
| Progress: stars, lessons finished, position, learning days, times each reading card was read (since `akshar-v18`) | Never lose progress; restore on a new phone | Same |
| Learning events: lesson opened, answer right/wrong, time taken, "hear again", stalls, early exits, reading card read (card, words tapped for help, time), app errors (≤160 chars), upload gaps (days the phone could not send, tries, last server answer; since `akshar-v17`), app version, whether the phone has a Hindi voice | Find hard screens and improve lessons | 6 months (180 days) at most, 4,000 events at most |
| Random learner id, hash of the phone's secret key | Make sure only that phone (or a restore link) can change the record | While used |

**Never collected:** phone number, location, contacts, photos, voice or recordings, advertising ids, cookies, third-party analytics. The hosting provider may keep IP addresses in short-lived technical logs; the app does not link them to learning data.

**If the learner taps "no":** nothing is sent except the nameless totals above. Progress stays on the phone only and the app works fully.

## How consent works

- First open shows a consent screen **spoken in Haryanvi Hindi**, so a learner who cannot read understands it: what is kept, why (progress never lost, teacher sees where they get stuck), that no phone number or location is taken, that it is for people 18 and over. Green tick = yes, red cross = no. A link opens `privacy.html`.
- The name screen comes after consent and can be skipped.
- Learners who said "no" are asked one more time (profile flag `ask2`), then never again by the app itself.
- **Withdraw:** avatar → shield button → "no". The server copy is deleted at once (`/api/forget`) and a marker stops an old phone re-creating it.
- **Access, correction, deletion:** the teacher can show, rename or delete a learner from the dashboard. Deletion removes the record completely.
- **Inactive learners:** records not updated for 2 years are deleted when the dashboard is opened.

## Security measures

See [architecture.md](architecture.md#security). In short: private storage, secret per phone (only its hash stored), dashboard key in a header with constant-time comparison, strict CSP, no third-party code, server-side validation of every field, previews kept apart from real learners.

## Rules for future changes

Any change that **adds a new kind of data, a new purpose, a new recipient or a longer retention**:

1. Needs the project owner's explicit approval before it is merged.
2. Must update the consent screen (spoken text), `privacy.html` (both languages) and this file in the same PR.
3. May need fresh consent from existing learners; decide this in the PR and record it in [decisions.md](decisions.md).

Planned features and their privacy notes:

- **Read-aloud checking:** speech recognition must run on the phone; no audio leaves the device.
- **Pause while driving:** speed checked on the phone only, never stored or sent.
- **Recorded audio:** content only, no learner data.

## History

| Date | Change |
| --- | --- |
| 2026-12-15 | Consent screen, sync, learner names and dashboard built (PR #7, live 2026-12-16). |
| 2026-12-17 | Second ask for learners who said no (PR #9). |
| 2026-12-25 | Reading-card progress added to progress and learning events (consented learners), and card sets to the nameless totals (every phone), at the owner's request that progress keeps being reported for all users. Same purpose, recipient and retention, so consent is not asked again; `privacy.html` updated. |
| 2026-12-17 | Grievance contact privacy@niramay.me added (PR #10). |
