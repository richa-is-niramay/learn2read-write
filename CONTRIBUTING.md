# Contributing

Thank you for helping adults learn to read. This app is used by people who cannot read the screen, so every change is judged on four things: **user experience** (simple, spoken, forgiving), **security**, **performance** (small, offline, low-cost phones) and **legality** (DPDP Act consent and privacy).

## Every change updates the docs

A pull request is not done until the documents in [`docs/`](docs/README.md) match it. Update them in the same PR:

| If the change… | Update |
| --- | --- |
| adds or changes a lesson | `docs/lessons.md`, the README lesson list, `docs/changelog.md` |
| changes code structure, a step type, storage, an API route, headers or hosting | `docs/architecture.md` |
| changes how to run, test, deploy or operate the app | `docs/runbook.md` |
| touches personal data, consent, retention or the privacy page | `docs/privacy-and-consent.md` and `privacy.html` (needs the owner's approval first) |
| changes goals, learners, scope or success measures | `docs/business-requirements.md` |
| makes a product or technical choice worth remembering | `docs/decisions.md` (newest at the top) |
| ships anything to learners | `docs/changelog.md` with the new service worker version |
| changes how lessons are written | `docs/lesson-authoring.md` |

Also update the "Last updated" line at the top of each file you touch.

## Other rules

- **Service worker:** when any served file changes, bump `VERSION` in `sw.js` and `APP_V` in `js/app.js` to the same value; add new files to `ASSETS`. Details: [docs/runbook.md](docs/runbook.md#the-service-worker-version-rule).
- **Merging to `main` deploys to learners.** Merge only with the project owner's go-ahead for that PR.
- **No secrets in the repo:** never commit `ADMIN_KEY`, `BLOB_READ_WRITE_TOKEN` or any key, and never paste them into docs, issues or PRs.
- **No third-party scripts, fonts or trackers.** The CSP only allows this site.
- **Learner names and personal details** stay out of the repository, which is public.
- Run `npm test` and walk any changed lesson screens before opening a PR.
