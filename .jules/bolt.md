## 2024-06-03 - [Recommend Engine Object.values bottleneck]
**Learning:** In `src/engine/recommend.js`, functions like `getCompositionAnalysis` and `deriveRolesFromPool` are called repeatedly (e.g., scoring loops or deep analysis). They contain nested loops over `Object.values(teamRoles)` and `Object.values(championPool)` which re-allocate arrays O(N) times inside the loop. This causes significant performance degradation and GC overhead.
**Action:** When performing membership checks (`includes`) inside hot loops, always pre-calculate a `Set` or an array outside the loop.
