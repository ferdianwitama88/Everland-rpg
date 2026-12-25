# Greenvale · browser build checklist

This build is for playtesting. The production bundler and a successful Pages upload alone do not satisfy the public release gate in MASTER_PLAN §47.

## Candidate workflow

1. Start with a clean checkout and Node 24. Run npm ci, npm test and npm run build.
2. Install Playwright Chromium or set CHROMIUM_PATH. Run npm run e2e. Review the capture files in test-results and the error reports for each failing scenario.
3. Open the build on Android Chrome, iOS Safari and Windows. Measure a five minute walk including a bridge, the market, the cottage, a fight, busy weather and another ten zone visits. Record device, browser, thermal state, graphics quality, frame times, draw calls and memory. Test 30 FPS on mid-range hardware and 60 FPS on faster hardware. Test the smallest phone in landscape and portrait.
4. Check accessibility at increased text size, contrast, keyboard navigation, touch targets, screen readers, motion preferences and audio sliders. Test real suspend, resume, low storage, tab conflict and offline reload. Confirm a fresh playthrough through the final reward. Leave hardware gates pending without observations.
5. Attach the audit to TEST_REPORT. Commit the source. Use node tools/publish.mjs only with the tested dist and clean checkout. Verify the Pages revision through the API, compare the served files with dist and check the hosted scene.

## Recovery

Keep the last known good gh-pages revision. Read its tree using git rev-parse with the revision followed by ^{tree}. Create a new commit using git commit-tree with this tree and the current gh-pages head as parent. Confirm identical trees before any rollback. Push the new commit by fast-forward only. Never force-push or delete the branch. Verify public assets and test save compatibility on a separate profile before rolling back. M2 has no saves and cannot resume a newer game.

If IndexedDB is unavailable, use Settings → Export JSON before closing. Keep an external backup. A corrupt primary may fall back to the previous valid backup. If both copies fail validation the game runs in memory and avoids overwriting them. Import in a working browser profile. Local saves do not synchronize between devices.
