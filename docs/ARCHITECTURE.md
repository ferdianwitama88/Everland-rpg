# Ownership and delivery
src/main composes adapters. Core owns fixed time and planar movement without DOM or Three. Engine maps keyboard and pointer intent, smooths an orthographic camera, and draws world and character independently of simulation speed. World builders emit meshes and matching colliders. Entities bind local GLB skeletons. UI uses HTML, CSS and a keyed string table. Config owns tuning. Add directories from §37 as their systems acquire behavior.

Future saves use versioned, validated snapshots and backup in one IndexedDB transaction. Export/import is needed for transfers. Browser storage can be cleared, is local to one origin and device, and is not cloud save. Future Web Audio starts on a gesture. Keep relative assets for Pages and later PWA packaging.

Pages uses static dist with relative paths. Publish only tested artifacts. Select branch gh-pages and root in Settings → Pages for branch deployment. Verify the actual HTTPS route and asset requests. Roll back by rebuilding a known good revision and publishing a new commit, preserving history.

Run npm run pages in a clean committed checkout to test, build and publish a fresh dist tree via tools/publish.mjs. This uses an isolated Git index, appends to gh-pages and never forces updates. A GitHub owner may need to enable branch publishing first.

The simulation owns x/z and facing. Each frame samples intent, advances zero or more fixed ticks, then blends the rig, updates the camera, tests obstruction and renders. Static ground and decor use 9-unit spatial batches. The sun shadow map is baked on first draw. Rowan carries a lightweight contact shadow. M2 keeps one outdoor root for the session. It is detached from rendering indoors. Only one interior exists at a time. On exit it is removed and its GPU geometries and materials disposed. The rig, controls, canvas, lights and camera persist. No new event listener is registered by a crossing.

## M2 ownership
- world/plan defines ten footprints and road segments. The directory and world use that layout. Landmark positions and actual door approaches are checked by flood-fill tests at 0.25-unit intervals.
- world/zones owns the active Traveller and legal transitions. It uses the current location and an explicit action. Entering spawns the player clear of the exit. The outside position on return is a tested door approach. The camera restores the exterior heading and zoom.
- world/palette holds reusable vertex arrays for primitive templates. Batch transforms positions and calculates normals on the combined geometry. Independently fading props have their own material. No texture or model requests are made on building entry.
- entities/residents adds local collisions and proximity greetings. ui/village shows a single action, a greeting or a locality hint. The map pauses walking. Zone content has no economic effects.

Append ?audit to inspect numeric movement, camera and renderer counters in the canvas data-frame attribute. These values never leave the browser.
