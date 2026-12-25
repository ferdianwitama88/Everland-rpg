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
- cottage-review · docs/cottage.jpg, in-game Chromium capture of the furnished player home, documentation only.

## M2 additions
All items below are original, local procedural assets under the same rights as Greenvale. No new third-party files, textures or runtime packages were added.

| ID | File | Production details |
|---|---|---|
| valley-plan | src/world/plan.ts, src/ui/village.ts | SVG directory from the same roads, buildings, pond and bridge coordinates used in the scene. |
| trade-signs | src/world/facade.ts | Palette meshes for gable emblems, striped canopies, kiln chimneys, clocks and pennants. |
| village-districts | src/world/districts.ts | Crop rows, fenced pasture, scarecrow, stalls, pond, fountain and garlands. Occluders fade independently. |
| interiors | src/world/room.ts | Ten layouts from reusable cutaway walls, windows, rugs, workbenches, tables, beds, books, hearths and lamps. Animated firelight. |
| neighbours | src/entities/residents.ts | Four headwear and hair variants, solid vertex colors, idle movement and procedural turning. No animation clips. |

## Adventure build

Original local procedural content. No new third-party runtime media.

| ID | Location | Construction |
|---|---|---|
| routes | src/world/expedition.ts | District palettes, trail, gate, low-poly guardian, telegraph ring and regional landmarks. Disposable vertex-colored batches. |
| field-life | src/world/homestead.ts | Crop stage meshes, farm animals, resource markers, chair and lamp. Runtime sway and bob. |
| cottage-extension | src/world/room.ts | Additional cutaway floor, shelf and rug. |
| travel-kit | src/engine/effects.ts | Procedural tool, shield, crown and outfit palette. Rain and snow point buffer. |
| valley-motif | src/audio/sound.ts | Original Web Audio oscillator motif, ambient bass and action tones. No fetched audio. |
| guide | src/ui/book.css | Responsive HTML controls. System fonts and text glyphs. |
