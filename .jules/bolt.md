## 2024-05-15 - [Avoid dynamic object key/value allocations in Node.js V8 hot loops]
**Learning:** Generating arrays via `Object.keys()` or `Object.values()` inside highly called hot loops incurs significant CPU and memory allocation overhead.
**Action:** Pre-calculate and cache keys/values of static dictionaries during initialization, and hoist invariant array allocations outside of loops.
