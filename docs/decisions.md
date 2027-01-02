# Decision log

_Keep this file current: see [CONTRIBUTING.md](../CONTRIBUTING.md). Add new decisions at the top. Each entry: date, decision, why, and what was rejected._

## 2027-01-02 — A second web address, with no redirect yet
- **Why:** the owner wants the app on learn2read-write.niramay.me.
- **Decision:** the new address runs alongside learn2read-write.vercel.app. Existing learners stay on the old one and see no new step.
- **Rejected for now:** redirecting the old address. Phones store progress, consent and the installed app per address, so existing learners would look new. A redirect first needs a tested way to carry progress across, and the owner's go-ahead.

## 2026-12-29 — The AI assistant can read results, without names and read-only
- **Why:** lessons are built daily, but the job building them could not see whether earlier ones were finished or remembered. The owner asked that it see results and adjust the next lessons.
- **Decision:** a separate route, `GET /api/results`, with its own key. It returns results without names or ids and cannot change anything. The key sits in the cloud environment as a network secret, so the assistant never sees it. `tools/results.mjs` turns the answer into a report and applies the owner's rule: a new set only when all live lessons are finished and the latest finished memory check is at least 4 of 5, otherwise revision. First taps are reported because wrong taps are unlimited and lessons can always be finished by guessing.
- **Rejected:** giving the assistant `ADMIN_KEY` (it can rename learners, approve deletions and make restore links; the owner's rule is that no history is lost without approval); direct access to the Blob store (its token can write and delete everything); daily dashboard screenshots (manual work, and they show names); emailing a report (one more copy of the data).
- **Open:** lawyer review of the notice to learners who agreed before this change.

## 2026-12-29 — A daily memory check, and one set of lessons a day
- **Why:** the first learner finished lessons 10 to 14 with 61–65% right on the first try, but word questions come right after the screen that speaks the same word, so right answers can be short-term memory. The owner asked to publish a set of lessons every day and to check memory daily.
- **Decision:** before the first lesson of a day, 5 words learned on earlier days: a picture and 3 look-alike written words, no sound, only the first tap recorded (event `m`, plus `mf` for the score), and a "Daily memory check" card on the dashboard. Words answered wrong come back first the next day. Leaving the check early counts as done for that day (no nagging). The check runs for every learner (it also helps learning) but answers are only sent for learners who said yes. A "set" is about five lessons, since lessons measured 4 to 5 minutes each. New lessons each end with two boards from lessons 10 and 11, the weakest area.
- **Rejected:** a spoken word with picture choices (tests hearing, not reading); counting every tap (guessing until right always finishes); asking it in the middle of lessons (would shift screen numbers that progress is saved by).

## 2026-12-27 — Adding a learner: a two-people button and a spoken question
- **Why:** the only way to add a learner was behind the learner's own circle, where nobody would look for it, and one tap on + created a profile straight away.
- **Decision:** a two-people button (with a + while there is one learner) on the map asks aloud whether someone else will learn on this phone. Only "yes" creates a profile; "no" or back changes nothing. With two or more learners the same button opens the list to switch. The learner's own circle now holds only their name and sharing choice. The button sits in the fixed top bar beside the speaker, because the row with the name scrolls out of view for learners further along.
- **Rejected:** a setting the teacher turns on (the teacher would not know who shares a phone); keeping it behind the learner's own circle (not findable); the top left corner (the home button is there on other screens, so a double tap on home would open it).

## 2026-12-27 — The teacher stays signed in for 30 days
- **Why:** the dashboard forgot the key whenever its tab closed, so the owner had to look it up in a password manager each time.
- **Decision:** the key is typed (or filled by the password manager) once and swapped for a signed cookie that lasts 30 days, or 12 hours at most if "Keep me signed in" is off. Page scripts cannot read the cookie, other sites cannot use it, it goes only to `/api/admin`, and the page no longer stores the key at all. Changing `ADMIN_KEY` signs out every device.
- **Trade-off:** anyone holding the teacher's unlocked phone or computer can open the dashboard during those 30 days, so the device needs a screen lock. Approved deletions stay restorable for 30 days.
- **Rejected:** keeping the key in `localStorage` (readable by scripts; Safari may clear it after 7 days); a key in the link (leaks through history and sharing); a short PIN (guessable); passkeys or accounts (stored credentials and more code for one user; reconsider if more teachers join).

## 2026-12-26 — No deletion without the owner's approval; history never trimmed
- **Why:** tapping ✗ erased a learner's server record and unsent events at once, losing history the owner had said must never be lost.
- **Decision:** "no" only stops sending; every deletion is a request the owner approves on the dashboard; approved deletions sit in a 30-day trash; learning history moves to history files instead of being trimmed.
- **Legal limit:** DPDP gives learners the right to withdraw and to erasure, and the 2025 Rules give 90 days to act. I recommended auto-approval after 90 days; the owner chose that requests never expire, knowing the legal risk. The dashboard shows days left and an overdue warning. "Keep" on a learner's own request warns that it needs a lawful reason. Lawyer to confirm.
- **Rejected:** deleting at once on "no" (the old behaviour); auto-approval after 90 days (owner's choice).

## 2026-12-26 — Take the save ETag from the Blob API; never save without the check
- **Why:** production logs showed a phone uploading 184 to 187 events and getting 409 "busy" on every try, while new records saved fine. Likely cause (not confirmed against the live store): bigger records are served compressed with a weak ETag (`W/"..."`) that never matches on a conditional write.
- **Decision:** for read-change-write, get the ETag from `head()` (the Blob API) first, then read the content (uncompressed, `W/` stripped as a backstop). If the blob changes in between, the write fails and is retried.
- **Rejected:** saving once without the check after three refusals (first draft of PR 18): it could overwrite events another upload had just added, and the owner wants no history lost.
- **Rejected:** client-side retries or new keys (the phone was already doing the right thing).

## 2026-12-25 — Read-and-reveal cards, reading wall, learning days that never reset
- **Why:** learners were not coming back. Learning to read pays off in months while short videos pay off in seconds, so reading itself needs a reward within a minute of opening. Chosen by the owner from a ranked list.
- **Decision:** cards show 2 to 6 words from taught letters, then a picture after a swipe or tap. About 4 of every 10 help people avoid being cheated (bills, prices, OTP, PIN). The map shows words readable and total learning days instead of stars and a streak; stars and the streak are still stored and shown to the teacher.
- **Sets stop after 10:** the first learner drives, so nothing plays on without end.
- **Rejected:** public rankings, guilt or lost streaks, prizes, reminders (need internet and permission; later if at all).
- **The wall is worked out from lesson progress**, not stored, so it cannot be lost.
- **Open:** native-speaker review of card wording; pause while the vehicle moves is still not built.

## 2026-12-23 — Nameless totals for lesson planning, hidden until 5 phones
- **Why:** the owner needs to know which lessons are finished and where learners have trouble, including from learners who did not agree to sharing, without asking learners anything new.
- **Decision:** phones send counts with no id, name or time; the server keeps only totals; the dashboard shows them once 5 phones have reported; no backfill; nothing new on learner screens; `privacy.html` describes it. Sent from every phone, including where the learner said "no" (owner chose this knowing the earlier spoken "no" reply said learning stays on the phone); that reply now says name and learning stay on the phone.
- **Rejected:** removing the consent check; an invite link or a second ask for a learner who said no (owner wants no new interaction); showing totals from the first phone (would in practice be one known person's data); a per-phone random id (would make the data personal).
- **Open:** lawyer review of the DPDP reading.

## 2026-12-17 — Project docs live in `docs/` and are updated with every change
- **Why:** the project is built in short steps across many sessions; written goals, architecture and lesson status stop knowledge being lost.
- **Rule:** see [CONTRIBUTING.md](../CONTRIBUTING.md). `docs/` is not deployed.

## 2026-12-17 — Lessons 4 to 9 follow curriculum weeks 4 to 8, plus a review lesson
- **Why:** the first learner finished lessons 1 to 3 quickly and had long waiting time. A review of street boards closes phase 2.
- **Next:** curriculum week 9 (joined letters) becomes lesson 10.

## 2026-12-17 — Grievance contact privacy@niramay.me
- **Why:** DPDP Act requires a way to raise complaints.

## 2026-12-17 — Ask learners who said "no" one more time
- **Why:** the first learner most likely tapped "no" by mistake, so the dashboard was empty. One more ask respects the choice while catching mistakes. Never more than twice.

## 2026-12-16 — Updates switch on at the home map or when the app is hidden
- **Why:** phones keep apps open for days, so waiting for a restart left learners on old versions.
- **Rejected:** switching mid-lesson (would lose the learner's place).

## 2026-12-15 — Multi-learner app with quiet backup, consent and a private dashboard
- **Decided by the owner:** silent sync (no backup chores for learners), learner name, privacy-friendly tracking, private teacher dashboard, several learners on one phone, DPDP consent spoken in Hindi, restore links made by the teacher.
- **Storage:** private Vercel Blob in Mumbai. **Rejected:** a database or Redis add-on (more cost and setup than a few learners need).
- **Rejected:** a fixed title naming one learner (PR #6 closed); the app greets each learner by name instead.

## 2026-12-14 — Skip-ahead check
- Tap the next locked stop → 6 questions from the current lesson; at most 1 wrong first try passes. Only the very next lesson, so no letters are skipped unseen.

## 2026-12-14 — App name पढ़ना लिखना सीखें, short name अक्षर
- **Why:** says what the app does in plain words.

## 2026-12-14 — Journey map home; future lessons shown as "coming soon"
- **Why:** shows progress without reading; locks felt like punishment.

## 2026-12-13 — Letters spoken slowly with their full sound
- Many TTS voices clip a bare क to "k", so letters are sent as कअ / "kah" at rate 0.5 with an 800 ms pause. Owner confirmed it sounds right.
- **Open:** recorded human voice as the long-term fix.

## 2026-12-13 — Installable offline web app (PWA) on Vercel
- **Why:** works offline on low-cost Android phones, installs from a link, no app store needed yet, free hosting, Mumbai region.
- **Rejected:** GitHub Pages (no functions for later backup), a native app for now (Play Store via Trusted Web Activity later, needs a custom domain).
- Production is public with no login; previews need a Vercel login.

## 2026-12-12 — Language, learner and curriculum shape
- Hindi in Devanagari, learners in Haridwar, voice with a Haryanvi tone, print in standard Hindi.
- First learner: a driver, 15 to 60 minutes a day, mostly alone. Knows Hindi letters and digits.
- 16-week curriculum in 4 phases; English street words as a side track; typing first, paper later; fully offline; ULLAS literacy certificate as an end bonus.
