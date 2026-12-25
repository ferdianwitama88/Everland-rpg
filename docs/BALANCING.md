# Movement tuning
All values live in src/config/tuning.ts. One unit approximates one metre. Walking at 3.35 and sprinting at 5.8 units per second preserve diagonal speed. The 0.31 radius leaves room on the bridge. Horizontal and vertical movement resolve separately per 1/60 second tick. A frame accounts for at most 100 ms to bound catch-up after interruption. Very slow rendering therefore slows travel.

No economy or simulated clock in this build. Before implementing them, simulate prices and progression against MASTER_PLAN §§13, 22, 24 and 41.

## M2 exploration
The outdoor walkable square extends 23 units from the center on each axis. Two bridges use the same width and bank limits. The pond excludes the player radius beyond its 4.8-unit waterline. See src/config/tuning.ts. Door range is 1.58 units around the exterior landing and 1.28 around the room exit mat. A greeting can appear within 2.19 units. Door actions take priority. No resources or rewards change hands.
