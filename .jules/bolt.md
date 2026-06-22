## 2024-06-22 - [Optimize getCompositionAnalysis Object.values]
**Learning:** In V8, evaluating `Object.values(teamRoles).includes(candidateName)` inside a hot loop traversing `allNames` (160+ champions) repeatedly recreates the array of team champions and executes O(N) lookup.
**Action:** Always hoist dynamic array creations like `Object.values()` outside hot inner loops, even if the source object is small.
