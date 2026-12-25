# Movement tuning
All values live in src/config/tuning.ts. One unit approximates one metre. Walking at 3.35 and sprinting at 5.8 units per second preserve diagonal speed. The 0.31 radius leaves room on the bridge. Horizontal and vertical movement resolve separately per 1/60 second tick. A frame accounts for at most 100 ms to bound catch-up after interruption. Very slow rendering therefore slows travel.

No economy or simulated clock in this build. Before implementing them, simulate prices and progression against MASTER_PLAN §§13, 22, 24 and 41.

## M2 exploration
The outdoor walkable square extends 23 units from the center on each axis. Two bridges use the same width and bank limits. The pond excludes the player radius beyond its 4.8-unit waterline. See src/config/tuning.ts. Door range is 1.58 units around the exterior landing and 1.28 around the room exit mat. A greeting can appear within 2.19 units. Door actions take priority. No resources or rewards change hands.

## Playtest economy

Start with 120 G, three apples, eight seeds, five feed and five tools or weapons. A normal stack holds 99 units. Each job advances every 100 XP and caps at 9,900 XP. Training unlocks at levels 2, 11 and 26. The final delivery requires level 76. At level 5 after training, choose 25% extra XP or 25 G per subsequent level of that job.

The clock advances one game minute per simulated second, starting at 07:00, with 30 days per season. Midnight or sleep advances the day and returns to 06:00. No offline earnings. Resource depletion lasts 35 game minutes. Stock replenishes at dawn. Buy prices are twice base value. Even maximum Merchant training yields at most 124% of base at direct sale. Stalls charge 80–150% of base with demand reduced at higher prices. Margin tests cover direct resale and the upper stall bound. Production chains still require longitudinal playtesting.

The farm opens with four beds and the barn with four stalls. Sleep after watering to advance through three nights. A tenth harvest guarantees a sunfruit. Every fifth catch at the lake guarantees a Moonfin. Tuning currently lives in config/content plus the associated gameplay modules. Move remaining effect and drop coefficients into balance data before final balancing.

The deterministic farm operating scenario in tests/economy.test.ts starts after capital improvements, so operating flows exclude construction. It tracks one animal and one bed for four seasons. Reconcile deposited = sold + remaining and closing gold = opening gold + receipts − input purchases every day.
