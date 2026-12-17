# Notes for Claude

Read [docs/README.md](docs/README.md) before changing anything, and follow [CONTRIBUTING.md](CONTRIBUTING.md).

- **Keep the docs current in the same PR** as every code or content change (table of which doc to update is in CONTRIBUTING.md). A PR that changes behaviour without updating `docs/` is incomplete.
- Bump `VERSION` in `sw.js` and `APP_V` in `js/app.js` together when any served file changes; add new files to `ASSETS`.
- Merging to `main` deploys to learners: ask the project owner before each merge. New data collection needs their explicit approval and updates to `privacy.html` and `docs/privacy-and-consent.md`.
- Never write secret values (`ADMIN_KEY`, `BLOB_READ_WRITE_TOKEN`) anywhere in the repo. The repo is public: keep learner names out.
- Weigh UX, security, performance and legality in every change.
