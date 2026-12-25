# Everland · A New Life

[Play Greenvale Village](https://ferdianwitama88.github.io/Everland-rpg/) · [Milestones](docs/ROADMAP.md) · [Test report](docs/TEST_REPORT.md)

An original single-player fantasy life RPG for the web. M2 opens Greenvale for exploration. Walk up to the red-roofed cottage, step inside, and find the teal mat to return. Cross either bridge to visit the guild, the blacksmith, the market and Festival Green.

![Greenvale in Chromium](docs/greenvale.jpg)
![Inside the cottage](docs/cottage.jpg)

## Controls

| Action | Keyboard and mouse | Touch |
|---|---|---|
| Move and sprint | WASD or arrows, hold Shift | Drag stick, hold Run |
| Look around | Q/R or drag, wheel to zoom | Swipe and pinch |
| Restore view | Home or compass | Tap compass |
| Enter or leave | E, Space or click the nearby prompt | Tap the nearby prompt |
| Directory | M or map icon | Tap map icon |
| Pause | Escape or pause icon | Tap pause icon |

Requires WebGL 2. Villagers offer short greetings. Buildings, stalls, plots and pasture are explorable scenery. Trading, farming, quest state and saving are scheduled separately. Reloading returns you to the main bridge.

## Development

Use Node 22.12+ or 24, npm ci and npm run dev. Build with npm run build and inspect dist via npm run preview. Run npm test, install Chromium with npx playwright install chromium or set CHROMIUM_PATH to an installed browser and run npm run e2e after building. npm run pages tests and publishes from a clean checkout.

For publishing see [architecture](docs/ARCHITECTURE.md). Start future work with [AGENTS.md](AGENTS.md) and [progress](docs/PROGRESS.md).
