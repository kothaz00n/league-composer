## 2024-05-18 - [Optimize Object.keys in Hot Loop]
**Learning:** In the `getRecommendations` hot loop within `src/engine/recommend.js`, the code was calling `Object.keys(championIdMap)` on every invocation. In highly called functions, generating new arrays via `Object.keys` incurs unnecessary allocations and CPU overhead (~350ms vs ~37ms for 100k iterations of array traversal vs object.keys traversal).
**Action:** Pre-calculate and cache the array of values or keys (`allChampionNamesCached`) once during initialization (`initializeEngine`) and reuse this cached array in the hot loop.
