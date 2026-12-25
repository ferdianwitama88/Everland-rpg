# M0 and M1 audit
- Verified on Cloud Linux, Node 24.22.3. Fresh npm ci in an isolated directory installed the lockfile. TypeScript strict and Vite production build completed. Three.js chunk exceeds Vite's default size advisory.
- Verified with Vitest, 7/7. Fixed-rate invariance, diagonal speed, bounded catch-up, sprint after camera rotation, wall contact, world bounds, bridge crossing, GLB skin and clip names, actual route and prop collisions.
- Tested in Playwright using installed Chromium and software WebGL. Both scenarios passed with no error-level console or page errors or failed HTTP status checks. Keyboard movement, R, wheel, Home, pause, simulation freeze and resume. Touch stick plus sprint, drag rotation, landscape resize and viewport fit. Browser tests use reduced device scale to limit CPU rasterization cost.
- Visual review of Chromium at 1280×768, 390×844 and 844×390. Corrected a river rock protruding into the bridge and reduced submitted geometry with spatial batches. After changes, initial desktop frame at 1024×640 had 90,898 triangles in 66 calls, portrait at 390×844 had 70,082 in 48 calls. These are renderer counters, not device benchmarks.
- Pending physical Android, iOS Safari, desktop Windows, frame pacing, thermal and memory soak, detailed gait and visual approval. Save corruption, duplication, economy and zone streaming checks are deferred until those systems exist.

## Public delivery
Verified GitHub Pages reported built for 5d4a896 from main 1c0f41e. HTTP GET returned 200 at the published project URL. A TLS-verified curl comparison matched the HTML, both JS files, stylesheet, SVG and GLB byte for byte against dist. Chromium on Cloud did not trust the local proxy CA, so the additional hosted touch smoke test used a disposable browser context ignoring TLS errors. The hosted scene rendered at 390 × 844 and reached Idle. No application security settings were changed.

## M2 · Scope and simulation audit

- Verified 10 Vitest checks and strict Vite build. Includes five movement tests, GLB validation, bridge traversal through the actual scene, reachability, repeat visits and greeting changes.
- Search at quarter-unit steps from spawn reached all ten door landings using only roads and bridges. The free-movement search reached all five outdoor points. Water excluded the pond center.
- Entered every building twice in simulation. Each cycle used a valid spawn clear of the exit trigger, walked to the exit and restored the correct exterior landing. Each disposable room mesh emitted its geometry release event. This check does not establish leak-free behavior in a long device session.
- Reviewed six camera positions in the dev build. Moved Mira to clear Rowan at spawn. Added lamp, kiosk and pennant fading, shifted festival poles away from roofs, and marked the active door on approach. Added an in-room exit cue.

### Browser regression

- Verified 3/3 Playwright scenarios in Chromium with software WebGL on the production build. The first run exposed an ambiguous pause test selector after adding a second dialog. Scoped the check to the resume control and reran the complete suite. No page errors, error-level console messages or failing HTTP response checks in the final run.
- Tested movement, camera rotation, zoom and reset, pause, time freeze, resume, multi-touch sprint and landscape resizing. The village scenario checked Mira's greeting, the 15-place directory at 390 × 844, a keyboard approach to the front door, touch entry and a keyboard return from the teal mat after resizing. Reviewed captures of the directory, arrival, interior and return.
- Recorded 103,567 triangles in 73 draw calls at the initial 1024 × 640 view and 74,609 in 53 calls at 390 × 844. Tests use reduced pixel density. Hardware frame rate, mobile thermal behavior and long-session memory use remain pending.

### M2 public delivery

GitHub Pages reported built for gh-pages revision 4510a60 from main 015165e. TLS-verified downloads matched the production HTML at the root and all seven deployed application files byte for byte, including the Three.js license and Rowan GLB.

A separate Chromium touch smoke test at [the public URL](https://ferdianwitama88.github.io/Everland-rpg/) rendered Greenvale at 390 × 844, displayed Mira's greeting, opened the map with 15 entries and closed it. All observed HTTP responses were 200 with no error-level browser or page events. As with M1, this disposable browser context bypassed the Cloud proxy certificate issue. The independent curl checks used normal certificate verification.

## M3 domain
12/12 unit tests including prior regression, equipped item protection, atomic failure and migration. Strict compilation passed. Browser integration pending.
M4 simulation · 15 tests passed. Three nights allow two wool collections and a third pending product. Checked growth, care, reproduction, upgrades, stock and gifts.
M5–7 simulation · 19/19 unit tests including Alert before Windup, dodge, cooldown, loot, seal, stock, atomic crafting, rank ceilings and price spread.

### Campaign integration
23 Vitest checks passed. Additional checks cover the expanded wing and furnishing collision, all six weather states across 120 days, retail and stall price margins, depth-specific mine depletion and the complete region graph including three chamber encounters, seal and final crown. The route test drives combat at fixed steps with controlled distance, no lucky hits and sleep between expeditions. It does not establish browser playability or difficulty by itself.

## M12–M13 · release checks in progress

- Strict TypeScript and production build passed. Vite reports the existing Three.js chunk size warning. Vitest passed 24 tests across four files. The additional contract test checks delivery before payment, duplicate rewards and exclusive job choices.
- Tested fresh onboarding on Chromium Linux at a touch viewport of 390 × 844. Named a character, picked a coat, collected the herb, claimed the welcome reward, manually saved, exported, reloaded, visited the forest, returned, imported and deliberately damaged the primary in an isolated profile. Chromium recovered the expected character and gold.
- Separate Chromium storage test used the real persistence module at an isolated test origin. Two readers observed the same initial head, one committed, the stale writer failed and a previous valid backup survived simulated corruption and resave.
- Corrected stylesheet order after detecting an overlapping greeting in the first capture. The original touch test had been targeting pre-layout button positions. It now gets control centers from the DOM and checks for occlusion. Normal rendering uses a higher pixel ratio than the test harness.
- Firefox headless on this Linux host could not allocate a WebGL 2 context. This is a blocked compatibility check. No physical phone, Safari or Windows results are available.
- Rollback drill used an isolated Git index and unreferenced local candidate and restore commits. Verified identical content to the prior Pages tree 4510a60 and preserved ancestry. No published branch was rolled back.
Touch regression passed with the joystick and sprint control tested together, camera drag, landscape sizing, pause, resume and the status-to-greeting boundary. Recorded spawn counters of 55 calls and 73,341 triangles in portrait, 75 calls and 102,299 triangles on desktop.
- The village test opened the 15-entry directory, entered the cottage on touch and used the keyboard to exit. Reviewed captures of creation, welcome, inventory, forest, the room and its exterior. Updated the project overview screenshots.
- Added an economy run for a mature farm with a greenhouse, one bed in use, a chicken and a single stall. Across 120 daily transitions the test reconciled feed, seeds, inventory deposited versus sold, stall income, total gold and save validation each dawn. It completed 39 harvests. This checks accounting rather than ideal income or long-term enjoyment.
- Final strict type check and 25/25 unit and simulation tests passed across five files. All five Chromium scenarios passed across runs. Three gameplay scenarios passed in one run. The desktop camera reset check timed out on the shared software renderer and passed on isolated rerun after raising browser wait budgets without changing thresholds. The fifth scenario ran separately against the storage adapter.

### Public playtest

Pages reported built for 683bba2 from main f88a5c8. TLS-verified HTTP downloads matched the root and all seven deployment files byte for byte. A disposable Chromium touch context at 390 × 844 loaded the public URL, created Fern with a plum coat, gathered an herb, opened the inventory and verified the name and single herb. HTTP responses were 200 and the page raised no observed errors. This additional browser check used a local certificate exception for the Cloud proxy, separate from the verified downloads. No application TLS settings changed.
