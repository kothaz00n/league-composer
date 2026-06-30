## 2024-05-18 - Hoist Object.values() from Hot Loops
**Learning:** Calling Object.values() inside deeply nested loops for membership checks (like substitution generation in recommend.js) causes significant O(N^2) complexity degradation due to redundant array allocations and garbage collection overhead.
**Action:** Always hoist dynamic array generation like Object.values() out of hot loops into a constant if the underlying object does not change during the loop iteration.
