# Ownership and delivery
src/main composes adapters. Core owns fixed time and planar movement without DOM or Three. Engine maps keyboard and pointer intent, smooths an orthographic camera, and draws world and character independently of simulation speed. World builders emit meshes and matching colliders. Entities bind local GLB skeletons. UI uses HTML, CSS and a keyed string table. Config owns tuning. Add directories from §37 as their systems acquire behavior.

Future saves use versioned, validated snapshots and backup in one IndexedDB transaction. Export/import is needed for transfers. Browser storage can be cleared, is local to one origin and device, and is not cloud save. Future Web Audio starts on a gesture. Keep relative assets for Pages and later PWA packaging.

Pages uses static dist with relative paths. Publish only tested artifacts. Select branch gh-pages and root in Settings → Pages for branch deployment. Verify the actual HTTPS route and asset requests. Roll back by rebuilding a known good revision and publishing a new commit, preserving history.

Run npm run pages in a clean committed checkout to test, build and publish a fresh dist tree via tools/publish.mjs. This uses an isolated Git index, appends to gh-pages and never forces updates. A GitHub owner may need to enable branch publishing first.

The simulation owns x/z and facing. Each frame samples intent, advances zero or more fixed ticks, then blends the rig, updates the camera, tests obstruction and renders. Static ground and decor use 9-unit spatial batches. The sun shadow map is baked on first draw. Rowan carries a lightweight contact shadow. Until zone transitions exist, the scene lifetime is the page lifetime. Future transitions must release geometries, materials, animation actions and event listeners.

Append ?audit to inspect numeric movement, camera and renderer counters in the canvas data-frame attribute. These values never leave the browser.
