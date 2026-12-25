# Local assets
All designs below are original to Everland. Project copyright reserved, with no third-party art, fonts or audio dependencies. The game ships no remote asset references.

| ID | Source and location | Production details |
|---|---|---|
| rowan | tools/hero.py → public/assets/rowan.glb | Blender 4.3.2, 6,168 triangles, vertex colors, one skin, six joints. Idle, Walk and Sprint via NLA. Rebuild with npm run hero. |
| greenvale | src/world/village.ts | Seeded meshes, river and moving foam, bridge, ground, railings and trail marker. Per-tile geometry budget depends on camera. |
| cottage, pine, broadleaf, flowers, lantern | src/world/props.ts and palette.ts | Baked solid palettes, no textures. Tree and building opacity responds to camera obstruction. |
| valley | public/crest.svg | Hand-authored vector mountains and stream. |
| controls | index.html | Inline SVG, CSS, platform fonts. |

Keep licenses with any future outsourced content. Runtime dependency Three.js is MIT, see public/THREE-LICENSE.txt.
- greenvale-review · docs/greenvale.jpg, Chromium capture of this project, documentation only.
