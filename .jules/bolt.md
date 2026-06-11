## 2024-05-19 - [WinRateProvider Role Lookup]
**Learning:** In `src/data/winRateProvider.js`, `getChampionStats` and `getImportedChampions` do an `Object.keys().find()` to resolve role names case-insensitively. This runs per-champion during composition analysis loops, creating a significant hot path. Direct property access with a fallback is much faster.
**Action:** Replace `Object.keys(obj).find(...)` with `obj[role] || obj[role.toLowerCase()] || Object.keys(obj).find(...)` when looking up keys in hot paths where the exact or lowercased key is highly likely to exist.
