# Known issues and scope

- No physical Android, iOS Safari or Windows measurements yet. Chromium on Cloud renders WebGL in software. Do not infer hardware FPS from automated test times.
- The exterior uses a static sun shadow per visit. The hero has a contact shadow. Rectangular collision can leave a gap beside curved decorations. Small props may briefly overlap the player silhouette from some angles.
- Vite warns about the Three.js chunk over 500 kB. The minified module is about 546 kB before compression.
- Browser refresh restarts at the main bridge. This build has no persistence, shop transactions, farm simulation, quest state or NPC schedules. Existing greetings are proximity cues only.
- Pages deploys from gh-pages at root. An earlier HTTP 403 during settings setup was resolved by branch deployment.
