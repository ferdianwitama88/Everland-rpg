# Everland · A New Life

[Play the Greenvale review build](https://ferdianwitama88.github.io/Everland-rpg/)

![Greenvale in Chromium](docs/greenvale.jpg)

An original single-player fantasy life RPG for the web. This milestone covers walking through a small part of Greenvale. The full life simulation is on the [roadmap](docs/ROADMAP.md).

Use Node 22.12+ or 24, npm ci and npm run dev. Build with npm run build and inspect dist via npm run preview. Run npm test, then install Chromium with npx playwright install chromium or set CHROMIUM_PATH to an installed browser and run npm run e2e after building.

WASD or arrows move relative to the screen. Hold Shift to sprint. Q/R turn, wheel zooms, Home resets the view and Escape pauses. On touch use the stick, hold Run, drag to orbit and pinch to zoom. Reloading resets the visit. Requires WebGL 2.

For publishing see [architecture](docs/ARCHITECTURE.md). Start future work with [AGENTS.md](AGENTS.md) and [progress](docs/PROGRESS.md).
