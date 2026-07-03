const { performance } = require('perf_hooks');

function benchObjectValues() {
  const teamRoles = { top: "Aatrox", jungle: "Lee Sin", mid: "Ahri", adc: "Jinx", support: "Thresh" };
  const allNames = Array.from({length: 167}, (_, i) => "Champ" + i);
  const teamChampions = [1, 2, 3, 4, 5];

  const iters = 10000;

  // unoptimized
  const t0 = performance.now();
  for (let i = 0; i < iters; i++) {
    for (const member of teamChampions) {
      for (const candidateName of allNames) {
        if (Object.values(teamRoles).includes(candidateName)) continue;
      }
    }
  }
  const t1 = performance.now();

  // optimized
  const t2 = performance.now();
  for (let i = 0; i < iters; i++) {
    const teamRoleValues = Object.values(teamRoles);
    for (const member of teamChampions) {
      for (const candidateName of allNames) {
        if (teamRoleValues.includes(candidateName)) continue;
      }
    }
  }
  const t3 = performance.now();

  console.log(`Object.values benchmark over ${iters} iterations:`);
  console.log(`Unoptimized: ${(t1 - t0).toFixed(2)}ms`);
  console.log(`Optimized: ${(t3 - t2).toFixed(2)}ms`);
}

function benchObjectSpread() {
  const allChampions = Array.from({length: 167}, (_, i) => "Champ" + i);
  const enemyNames = ["Enemy1", "Enemy2", "Enemy3", "Enemy4", "Enemy5"];
  const champData = { counters: { Enemy1: 0.55, Enemy2: 0.45 } };
  const dynamicCounters = { Enemy2: 0.48, Enemy3: 0.52 };

  const iters = 10000;

  // unoptimized
  const t0 = performance.now();
  for (let i = 0; i < iters; i++) {
    for (const champ of allChampions) {
      const mergedCounters = { ...(champData.counters || {}), ...dynamicCounters };
      for (const enemyName of enemyNames) {
        const winrate = mergedCounters[enemyName];
      }
    }
  }
  const t1 = performance.now();

  // optimized
  const t2 = performance.now();
  for (let i = 0; i < iters; i++) {
    for (const champ of allChampions) {
      const staticCounters = champData.counters || {};
      for (const enemyName of enemyNames) {
        const winrate = dynamicCounters[enemyName] ?? staticCounters[enemyName];
      }
    }
  }
  const t3 = performance.now();

  console.log(`\nObject Spread benchmark over ${iters} iterations:`);
  console.log(`Unoptimized: ${(t1 - t0).toFixed(2)}ms`);
  console.log(`Optimized: ${(t3 - t2).toFixed(2)}ms`);
}

benchObjectValues();
benchObjectSpread();
