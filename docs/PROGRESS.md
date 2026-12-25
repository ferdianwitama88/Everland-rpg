# Adventure playtest · M13 validation in progress

The owner authorized work through M13. This is a browser playtest with implementation across the roadmap. Keep the release gate open. See KNOWN_ISSUES.md for content gaps and TEST_REPORT.md for evidence. Do not infer final feature acceptance from the existence of a playable route.

| Stage | Working scope | Outstanding |
|---|---|---|
| M0–2 | Build system, hero, controls, Greenvale, ten interiors, two bridges | Hardware review |
| M3 | Inventory, gear, stats, local save and transfer | Full item-instance UX, device suspension |
| M4 | Plots, seasonal growth, mutations, care, breeding, farm and barn upgrades | Animal behavior and upgrade art |
| M5 | Timed attacks, spells, pursuit, dodge, three chambers, loot and defeat | Full combat set and handcrafted encounter variety |
| M6 | Ten jobs, XP, tier gates, specialties and mastery trials | Long progression study and wider job trees |
| M7 | Mining, gathering, fishing, stations, store and trade | Recipe variety, duration and enhancement |
| M8 | Clock, weather, relationships, seasonal fairs, family state | Itineraries, festival scenes, family content |
| M9 | Furnished wing, placement checks, six stall specialties | Shop spaces and household depth |
| M10 | Routes, waypoints, lake, capital, mountain and ruins | District and exploration depth |
| M11 | Collections, requests, rare paths, final guardian and crown | Complete journal categories and content |
| M12 | Dynamic light, weather, props, original sound, HUD and guide | Device profiling, accessibility, clips, language coverage |
| M13 | Production build, unit and browser regression, rollout checklist | Real hardware, full playthrough, release sign-off |

Next actions are to close remaining content and device gates. Preserve save compatibility with schema 3 and retain previous Pages history.

Published [browser playtest](https://ferdianwitama88.github.io/Everland-rpg/) from f88a5c8 as Pages revision 683bba2. Verified strict compilation, production bundle, 25 Vitest checks, five Chromium scenarios across runs and a hosted first-item smoke check. Firefox WebGL and real hardware remain blocked. Consult TEST_REPORT for reruns and scope.
