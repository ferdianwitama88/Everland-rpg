# Ownership and delivery
src/main composes adapters. Core owns fixed time and planar movement without DOM or Three. Engine maps keyboard and pointer intent, smooths an orthographic camera, and draws world and character independently of simulation speed. World builders emit meshes and matching colliders. Entities bind local GLB skeletons. UI uses HTML, CSS and a keyed string table. Config owns tuning. Add directories from §37 as their systems acquire behavior.

Future saves use versioned, validated snapshots and backup in one IndexedDB transaction. Export/import is needed for transfers. Browser storage can be cleared, is local to one origin and device, and is not cloud save. Future Web Audio starts on a gesture. Keep relative assets for Pages and later PWA packaging.

Pages uses static dist with relative paths. Publish only tested artifacts. Select branch gh-pages and root in Settings → Pages for branch deployment. Verify the actual HTTPS route and asset requests. Roll back by rebuilding a known good revision and publishing a new commit, preserving history.
