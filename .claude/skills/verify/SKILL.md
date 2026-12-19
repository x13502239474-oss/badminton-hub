---
name: verify
description: Lint, build, and verify badminton-hub with GitHub Pages subpath hosting from a fresh state.
---

# Verify

Run these steps after any non-trivial change and include the actual output in your PR description:

1. Run the deterministic check script:
   ```bash
   bash scripts/check.sh
   ```
2. Preview the built PWA locally:
   ```bash
   VITE_BASE_PATH=/badminton-hub/ npm run build
   npx vite preview --host 127.0.0.1 --port 4173
   ```
3. Verify the real rendered entry and a failure/empty-state path:
   - Confirm `http://127.0.0.1:4173/badminton-hub/` returns HTTP 200 and loads `manifest.webmanifest` and `data/bwf-rss.json` without 404s.
   - Exercise the modified view and one empty/invalid-input path with zero uncaught console errors.
4. Stop the preview server cleanly and report the exact commands and observed output.
