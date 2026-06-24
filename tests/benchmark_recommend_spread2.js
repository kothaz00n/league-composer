const assert = require('assert');

const MOCK_SIZE = 160; // Approximate number of champions

const champData = {
    counters: {
        "Ahri": 0.52,
        "Zed": 0.48,
        "Yasuo": 0.49
    }
};

const dynamicCounters = {
    "Yasuo": 0.45,
    "Yone": 0.51
};

const enemyNames = ["Ahri", "Yasuo", "Yone", "Katarina", "Zed"];

function withSpread() {
    let score = 0;
    for (let i = 0; i < MOCK_SIZE; i++) {
        // This is inside a hot loop (160 champions) per draft update
        const mergedCounters = { ...(champData.counters || {}), ...dynamicCounters };
        for (const enemyName of enemyNames) {
            if (mergedCounters[enemyName]) {
                const winrate = mergedCounters[enemyName];
                score += winrate;
            }
        }
    }
    return score;
}

function withoutSpread() {
    let score = 0;
    for (let i = 0; i < MOCK_SIZE; i++) {
        // Avoid spread in hot loop
        const baseCounters = champData.counters || {};
        for (const enemyName of enemyNames) {
            // Check dynamic first, then base
            const winrate = dynamicCounters[enemyName] !== undefined ? dynamicCounters[enemyName] : baseCounters[enemyName];
            if (winrate !== undefined) {
                score += winrate;
            }
        }
    }
    return score;
}

console.log("Warming up...");
for (let i = 0; i < 50000; i++) {
    withSpread();
    withoutSpread();
}

console.log("Benchmarking withSpread...");
const start1 = process.hrtime.bigint();
for (let i = 0; i < 50000; i++) {
    withSpread();
}
const end1 = process.hrtime.bigint();
const time1 = Number(end1 - start1) / 1e6;

console.log("Benchmarking withoutSpread...");
const start2 = process.hrtime.bigint();
for (let i = 0; i < 50000; i++) {
    withoutSpread();
}
const end2 = process.hrtime.bigint();
const time2 = Number(end2 - start2) / 1e6;

console.log(`With Spread: ${time1.toFixed(2)}ms`);
console.log(`Without Spread: ${time2.toFixed(2)}ms`);
console.log(`Improvement: ${((time1 - time2) / time1 * 100).toFixed(2)}%`);
