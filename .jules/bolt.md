## 2024-06-26 - [Hoisting object conversions in hot paths]
**Learning:** In Node.js/V8, generating arrays via `Object.values()` or `Object.keys()` inside highly called hot paths or nested loops incurs significant memory allocation overhead and complexity degradation.
**Action:** Always pre-calculate and cache arrays from static objects outside nested loops to avoid O(N*M) performance degradation. For very small collections (N <= 5), an array `.includes()` check can execute significantly faster than a `Set.has()` lookup.
