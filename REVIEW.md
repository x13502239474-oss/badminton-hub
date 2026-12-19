# Review instructions

Failure in this repo means broken GitHub Pages subpath hosting (`/badminton-hub/` assets or `data/bwf-rss.json` 404), IndexedDB (`idb`) schema regression that loses user training records, broken PWA service worker caching, or weakened checks. Those are always Important.

- Every claim about behavior must cite a file and line number as evidence.
- If a bug is part of a repeated pattern, call out the pattern so every instance gets fixed.
- When `vite.config.ts`, `idb` store code, or `scripts/sync-bwf-rss.mjs` changes, check subpath asset URLs, IndexedDB upgrade paths, and empty RSS feed handling.
- Skip `package-lock.json`, generated build output, and anything `scripts/check.sh` already checks.
- Style and naming suggestions are a Nit. Report at most 5 Nits per review.
