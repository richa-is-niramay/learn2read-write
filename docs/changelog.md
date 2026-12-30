# Changelog

_Newest first. One entry per merged PR that reaches learners, with the service worker version it shipped as. Keep this file current: see [CONTRIBUTING.md](../CONTRIBUTING.md)._

## Unreleased
- **akshar-v26 (PR pending):** lessons 20 to 22, a revision set on the hardest words so far: half letters and र joins (स्कूल रास्ता ट्रेन निकास rebuilt and typed again), medicine labels and words forgotten in the memory check (गोली मात्रा बिल सीट; EXP year, MRP amount), and reading without sound (a picture and 3 look-alike written words, like the memory check). 18 new reading cards (129 in all). Number boards no longer wrap on narrow phones. No new data.
- **akshar-v25 (PR pending):** the owner's AI assistant can read learning results without names, read-only, through `/api/results` and `tools/results.mjs`, to plan the next lessons. Off until `RESULTS_KEY` is set. The consent screen says so in one more spoken line and in its small text, and the privacy page explains it. The dashboard shows each learner's results code. No new data is collected and stored data is not changed.
- **akshar-v24 (PR pending):** lessons 15 to 19: forms (क्ष, न्म; पिता जन्म तिथि हस्ताक्षर फ़ोन; which box asks what; NAME, DATE), driver papers and the road (इ, ृ; कृपया लाइसेंस बीमा चालान टोल पार्किंग; कृपया धीरे चलें; toll amount; PARKING, SLOW), the bank app as practice (भुगतान राशि भेजें सफल विफल शेष; भुगतान सफल/विफल; reading the amount and balance; UPI, PIN), warnings, packets and safe messages (सावधान ख़तरा बिजली ज़हर हिलाएं बच्चों; बच्चों से दूर रखें; a bank SMS amount; OTP, DANGER), and a review that also brings back the half-letter and र-join words and EXP/MRP. Every new lesson repeats two words from lessons 10 and 11. 30 new reading cards (111 in all). **New:** a daily memory check: before the first lesson of a day, 5 words learned on earlier days, shown as a picture with 3 look-alike written words, no sound, only the first tap recorded; forgotten words come back first the next day. New learning events `m` and `mf` (sent only for learners who said yes) and a "Daily memory check" card on the dashboard; privacy page updated. Dashboard fix: "Skipped ahead" now shows for lessons passed with the skip-ahead check. Long number choices are wide buttons.
- **akshar-v23 (PR pending):** a two-people button on the lesson map to add or switch learners. It asks aloud "Is someone else going to learn on this phone?" and creates a learner only after a yes. The list of learners ticks the current one. The learner's own circle now opens just their name and sharing choice. Existing learners, progress and history are unchanged; no new data is collected.
- **Dashboard and server only (PR pending, no app version bump):** the teacher stays signed in on their own device for 30 days instead of typing the dashboard key each time, and password managers can save and fill the key. "Lock" is now "Sign out". Nothing changes for learners.
- **akshar-v22 (PR pending):** the teacher dashboard shows each learner's "Words from lessons" in four groups: read right, needs practice, seen with no answers recorded, and skipped ahead. Letters are listed separately. It is built from answers already uploaded on lesson screens, so no new data is collected. Practice and skip-ahead answers can't be tied to a word, so they are not counted. App files are unchanged; the version bump only follows the rule.
- **akshar-v21 (PR #19, 2026-12-26):** lessons 10 to 14: half letters (स्ट स्प स्त स्क; स्टेशन अस्पताल रास्ता स्कूल; ठ ढ अ; HOSPITAL, TOILET), र in joins (प्र ट्र र्म; प्रवेश निकास ट्रेन धर्मशाला शौचालय; ENTRY, EXIT), addresses and bus boards (झ ष ज़; गली मकान बाएं दाएं बाज़ार; house and lane numbers; हरिद्वार ऋषिकेश देहरादून; ONE WAY, NO PARKING), medicine labels (त्र श्री; गोली सुबह शाम रात मात्रा ठंडा; how many a day; EXP, MRP), and a travel review. 30 new reading cards (81 in all). "One more round" now mixes 2 questions from earlier lessons into each round. New board styles (railway yellow, hospital) and word/number choices.
- **akshar-v20 (PR pending):** no deletion without the owner's approval. "No" after "yes" stops sending and erases nothing on the phone or server; "yes" again continues the same record. Deletion requests wait on the dashboard until approved (approve, keep; overdue warning after 90 days); approved deletions stay restorable for 30 days. Learning history is no longer trimmed (180 days / 4,000 events): older events move to history files. Phone holds 10,000 unsent events instead of 2,000. Spoken "no" reply and privacy page updated.
- **Server only (PR pending, no app version bump):** uploads to a learner record that has grown past about 1 KB were refused with "busy" (409) every time, so learner cards froze after their first days. The server now takes the ETag for a save from the Blob API (not from the download) and reads content uncompressed, so saves match again; a save is never made without the check, so no upload can overwrite another's events. Logs one outcome line (no ids) if a save is still refused.
- **akshar-v19 (PR pending):** phones stuck with sharing on but no server key upload again (as a fresh record); outcome-only log lines for uploads.
- **akshar-v18 (PR pending):** read-and-reveal cards (52, in sets of 10, unlocked by lesson), a wall of words the learner can read, learning days that never reset with a warm welcome after a gap. Card reading is saved with progress, backed up, restored and shown on the dashboard. Offline event queue grown from 400 to 2,000 and sent in full once online. Events no longer sent twice if the learner is switched during an upload. Dark mode: cards, buttons and map stops are light again, so letters are readable.
- **akshar-v17 (PR pending):** uploads repair themselves (size-capped batches, refused batch dropped, fresh record after a refused key), upload gaps reported to the dashboard, phones counted on first open.
- **akshar-v16 (PR pending):** nameless totals (lessons finished, where lessons are left, skip-ahead checks, app errors) from every phone, including where the learner said "no" (spoken "no" reply now says name and learning stay on the phone); dashboard panel shown once 5 phones report; privacy page updated. No new screens for learners.
- Project documentation in `docs/` (goals, architecture, lessons, authoring guide, runbook, privacy record, decisions, this changelog) and a rule to keep it updated. No app change, no version bump.

## akshar-v15 — 2026-12-17 (PR #12)
- Lessons 7 to 9: bank and closed (भ छ, े ै ं; बैंक पैसा बंद रेल; BANK, PIN), road and police station (थ ध ड़, ो ौ; सड़क गाड़ी चौक थाना; STOP, POLICE), and a market-board review.

## akshar-v14 — 2026-12-17 (PR #11)
- Lessons 4 to 6: ज ह ग व; ि ी with ट ड; ु ू with श फ. Words जमा आज वापस गाना, बिल टिकट दिन सीट, दुकान रुपया पुल फूल. English ATM, OTP, OPEN, CLOSED.

## akshar-v13 — 2026-12-17 (PR #10)
- Grievance email privacy@niramay.me on the privacy page.

## akshar-v12 — 2026-12-17 (PR #9)
- Learners who said "no" to sharing are asked once more.

## akshar-v11 — 2026-12-16 (PR #8)
- Updates reach phones without a restart: switch on at the home map or when the app is hidden; an open lesson reopens at the same screen.

## akshar-v10 — 2026-12-16 (PR #7)
- Quiet backup with consent (DPDP), learner names, several learners per phone, learning events, teacher dashboard at `/admin`, restore links for new phones, privacy page.

## akshar-v9 — 2026-12-14 (PR #5)
- App title पढ़ना लिखना सीखें.

## akshar-v8 — 2026-12-14 (PR #4)
- Lesson 3 money words (न प द ख; नाम दाम खाता पता). Skip-ahead check. Practice round fixes.

## akshar-v6 — 2026-12-14 (PR #3)
- Journey map home, back and forward arrows, resume anywhere, streaks and spoken counts, backup link and QR, "coming soon" stops.

## akshar-v4 — 2026-12-13 (PR #2)
- Letters spoken slowly with their full sound, with real pauses.

## akshar-v2 — 2026-12-13 (PR #1)
- First installable offline app: lessons 1 and 2, Vercel hosting with security headers.

Closed without merging: PR #6 (title naming one learner), replaced by per-learner greetings.
