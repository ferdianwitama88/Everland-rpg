# Everland · A New Life

[Play the browser build](https://ferdianwitama88.github.io/Everland-rpg/) · [Progress](docs/PROGRESS.md) · [Tests](docs/TEST_REPORT.md) · [Known limits](docs/KNOWN_ISSUES.md)

A single-player fantasy life RPG set in Greenvale. This is a **playtest build**. Public release checks remain open.

## Your first day

1. Enter a name and pick a coat. Tap **Gather Herb** by the sign, then open **Guide** to collect Mira’s welcome gift.
2. Choose **Travel** in the field guide. Select a village waypoint for directions or leave for a new area. In Greenvale, walk west of the red-roofed cottage for the garden. Till, sow and water a bed, then visit the cottage to sleep. Each watered night advances one stage.
3. Visit Clover Barn to buy an animal. Feed and pet it each day. Buy supplies at the General Store. Inside the blacksmith, clinic, kitchen or your own cottage, open **Actions** for recipes.
4. Visit Whispering Forest. Approach the guardian, attack and dodge its red windup ring. **Route** lets you return even before winning. Defeat the forest guardian to open Briar Hollow. Bring food and check the **Guild** tab for spells and training.
5. Pick up requests and discoveries in **Journal**. Review your stats and equipment in **Bag**. Use **Settings** to save or back up your journey.

![Cottage and village](docs/greenvale.jpg)

## Controls

| Action | Keyboard | Touch and mouse |
|---|---|---|
| Walk, sprint | WASD or arrows, hold Shift | Drag the stick and hold Run on mobile |
| Look around | Q/R and Home | Drag scene, wheel or pinch, compass to reset |
| Enter or leave a building | E or Space | Tap the prompt near a door or the teal exit mat |
| Local activity | F | Gather, Actions or Route |
| Items and shortcuts | B, 1–4 | Bag, then choose an item to use, equip or pin |
| Village directory | M | Map icon in Greenvale |
| Travel and journal | T and J | Guide tabs |
| Attack, heavy, magic | X, H, C | Cut, Heavy, Cast |
| Dodge and guard | V and Z | Dodge, Block |
| Pause | Escape | Pause icon |

## Save data

IndexedDB stores your progress locally for this browser, device and site. Clearing site data can erase saves. Use Settings → Export JSON for backups and Settings → Import JSON to transfer progress. Avoid playing the same save in multiple tabs. The clock pauses in menus and while hidden. There is no offline progress or cloud synchronization.

## Development

Requires WebGL 2, Node 22.12+ or 24 and npm. Run npm ci and npm run dev. Use npm test and npm run build, then npm run preview. Install Playwright Chromium or set CHROMIUM_PATH before npm run e2e. See [release checklist](docs/RELEASE.md) for deployment and rollback. Read [AGENTS.md](AGENTS.md) before changing the project.
