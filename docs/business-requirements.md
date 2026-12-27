# Business requirements and goals

_Last updated: 2026-12-27. Keep this file current: see [CONTRIBUTING.md](../CONTRIBUTING.md)._

## Why this app exists

Many adults in India never went to school. They work and earn a living, but they cannot read or write, so everyday tasks depend on other people: using a banking app, reading an address, finding the right bus or shop from its board, following instructions on a packet or a medicine strip.

**Goal:** a very simple, interesting and fun app that teaches these adults to read and write their own language. They should read everyday words and signs within a few months, and go on to read books and anything else that comes their way.

## Who it is for

| | |
| --- | --- |
| Language | Hindi in Devanagari script. Speech is Hindi with a friendly Haryanvi tone; on-screen text stays standard Hindi, because signs, apps and forms use it. |
| First learners | Adults in Haridwar (Uttarakhand). |
| First learner profile | A driver who studies in waiting time between trips: 15 minutes to 1 hour a day, mostly alone, on an Android phone. Already recognises Hindi letters and digits but cannot yet read words. |
| Also wanted | Common English street words (ATM, OTP, BANK, STOP and so on), because Indian streets and apps use them everywhere. |
| Later | Other learners and possibly other Indian languages and scripts. |

## What the learner must be able to do

These are the daily needs the curriculum is built around, in order:

1. **Money:** read prices, a passbook, bank counters, ATM screens, OTP warnings, and later a banking or UPI app.
2. **The street:** read shop, bank, bus-stand and road boards; tell OPEN from CLOSED.
3. **Getting around:** read entries, exits, stations, hospitals, addresses, routes, road signs and local bus boards (हरिद्वार, ऋषिकेश, देहरादून).
4. **Health and paperwork:** read medicine labels (dose, expiry), simple forms, product instructions, and bank SMS messages (spot fake ones).
5. **Reading for real:** read a short story, then graded readers and books.
6. **Writing:** type on the phone's keyboard from the start (send a message, search, fill a form); write on paper later.
7. **Bonus at the end:** sit an official literacy assessment, for example ULLAS FLNAT (NIOS certificate). Whether self-learners can register still needs checking.

## Product requirements

### Must have

- **No reading needed to use the app.** Every instruction is spoken. Text appears as instruction only after its words are taught.
- **Respect for adults.** No childish themes; examples come from work, money, family and travel. Mistakes never scold: a wrong choice fades and the prompt plays again.
- **Short and forgiving.** One lesson is about 15 to 20 minutes and can be dropped at any screen and resumed at the same screen. A missed day costs nothing.
- **A reward for reading within a minute.** Short cards that reveal a picture after reading, a wall of words the learner can read, and learning days that never reset. No endless feed, rankings or guilt.
- **Works offline.** After the first visit the app opens and teaches with no internet. Low-cost Android phones and slow networks are the target.
- **Useful order.** Letters come in the order that unlocks the most daily-life words soonest, not alphabet order. Each word is sounded out, then read whole, then found on a real-looking board.
- **Shared phones.** Several learners can use one phone, each with their own progress. A learner can add another person without the teacher, but not by accident: the app asks aloud first. No passwords.
- **Never lose progress.** Progress is saved on the phone at every step and, if the learner agrees, quietly backed up so it survives a lost or new phone.
- **Privacy by default and legal compliance.** Consent under India's Digital Personal Data Protection (DPDP) Act, spoken in Hindi before anything leaves the phone. No phone number, location, contacts, voice or third-party trackers. See [privacy-and-consent.md](privacy-and-consent.md).
- **A teacher view.** A private dashboard shows where each consenting learner gets stuck, so lessons can be improved.

### Should have (planned, see [lessons.md](lessons.md#not-built-yet))

- Placement check on day 1, so known letters go faster.
- Read-aloud checking with speech recognition on the phone (no recordings leave the device).
- Recorded human voice in a familiar accent instead of the phone's text-to-speech.
- Pause lessons while the vehicle is moving (speed checked on the phone only, never stored or sent).
- Per-phase downloads to save storage as content grows.
- Play Store app (Trusted Web Activity), which needs a custom domain.

### Not goals

- Accounts, ads, social features or selling data.
- Teaching grammar terms or the alphabet chart for its own sake.
- Replacing a teacher where one is available: the app should also work alongside one.

## Constraints

- **Cost:** runs on Vercel's free (Hobby) tier with a private Vercel Blob store; a handful of learners costs nothing.
- **Size:** the whole app is about 250 KB, downloaded once.
- **Security:** strict Content-Security-Policy, no outside scripts or fonts, every value from a phone checked on the server. See [architecture.md](architecture.md#security).
- **Content quality:** word lists and Haryanvi prompts are a first pass and still need review by a native-speaking teacher.

## How we know it works

- The first learner finishes lessons on their own, without help, in their waiting time.
- Learners come back: days learned per week holds or grows.
- Dashboard signals improve over time: fewer wrong first tries, fewer "hear again" taps and 9-second stalls on the same screen, fewer early exits.
- Real-life tasks succeed outside the app: reading a passbook line, a shop board, a bus board, a medicine strip, their own address.
- Phase milestones in the curriculum: money words by week 4, street boards by week 8, getting around by week 12, a one-page story by week 16.

## Open questions

- Does the first learner already read any English letters?
- Can they blend letters into words already? If yes, the plan could shrink to about 10 weeks.
- Do they use UPI? This decides how early banking-app screens come.
- Which phone keyboard layout is easiest for a new reader?
- Recorded voice or text-to-speech for the long term?

## Sources

- Curriculum draft (16 weeks, 4 phases): Claude Doc "First-months reading curriculum (draft)", shared with the project owner.
- Decisions and their dates: [decisions.md](decisions.md).
