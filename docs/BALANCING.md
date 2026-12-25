# Movement tuning
All values live in src/config/tuning.ts. One unit approximates one metre. Walking at 3.35 and sprinting at 5.8 units per second preserve diagonal speed. The 0.31 radius leaves room on the bridge. Horizontal and vertical movement resolve separately per 1/60 second tick. A frame accounts for at most 100 ms to bound catch-up after interruption. Very slow rendering therefore slows travel.

No economy or simulated clock in this build. Before implementing them, simulate prices and progression against MASTER_PLAN §§13, 22, 24 and 41.
