## 2026-06-24 - [Avoid Object.values() inside hot loops]
**Learning:** In Node.js/V8, generating arrays via `Object.values()` inside loops incurs significant CPU and memory allocation overhead. Calling `Object.values()` on parameters like `teamRoles` inside a nested loop for every champion candidate degraded performance significantly.
**Action:** Always pre-calculate and cache arrays from objects before entering hot loops, such as by assigning `const teamValues = Object.values(teamRoles);` outside the loop.
