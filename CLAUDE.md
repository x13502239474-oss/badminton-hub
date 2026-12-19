# Project Rules

Run `bash scripts/check.sh` to verify changes. CI runs the exact same script on every PR.

## What you cannot see from the code

- Production deploys to GitHub Pages at `/badminton-hub/` (driven by `VITE_BASE_PATH` or `GITHUB_ACTIONS=true` + `GITHUB_REPOSITORY`). Keep asset, icon, and `data/bwf-rss.json` fetches compatible with both subpath (`/badminton-hub/`) and relative (`./`) bases.
- `.github/workflows/deploy.yml` runs `node scripts/sync-bwf-rss.mjs` every 6 hours to refresh `public/data/bwf-rss.json`. Keep frontend RSS parsing resilient when items are empty or partial.
- User training logs live in browser IndexedDB (`idb`); keep schema changes backwards-compatible because there is no server database.
- Do not modify `scripts/check.sh`, `.claude/hooks/`, `.claude/settings.json`, or `tests/acceptance/` to make a failing check pass; if a check appears wrong, stop and explain why.
- Do not push directly to `main` or merge PRs autonomously, because pushes to `main` automatically deploy to GitHub Pages.
