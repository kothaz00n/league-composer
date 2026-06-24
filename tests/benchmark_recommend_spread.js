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
    let matches = 0;
    for (let i = 0; i < MOCK_SIZE; i++) {
        const mergedCounters = { ...(champData.counters || {}), ...dynamicCounters };
        for (const enemyName of enemyNames) {
            if (mergedCounters[enemyName] !== undefined) {
                matches++;
            }
        }
    }
    return matches;
}

function withoutSpread() {
    let matches = 0;
    for (let i = 0; i < MOCK_SIZE; i++) {
        for (const enemyName of enemyNames) {
            const winrate = dynamicCounters[enemyName] !== undefined ? dynamicCounters[enemyName] : (champData.counters && champData.counters[enemyName]);
            if (winrate !== undefined) {
                matches++;
            }
        }
    }
    return matches;
}

console.log("Warming up...");
for (let i = 0; i < 10000; i++) {
    withSpread();
    withoutSpread();
}

console.log("Benchmarking withSpread...");
const start1 = process.hrtime.bigint();
for (let i = 0; i < 10000; i++) {
    withSpread();
}
const end1 = process.hrtime.bigint();
const time1 = Number(end1 - start1) / 1e6;

console.log("Benchmarking withoutSpread...");
const start2 = process.hrtime.bigint();
for (let i = 0; i < 10000; i++) {
    withoutSpread();
}
const end2 = process.hrtime.bigint();
const time2 = Number(end2 - start2) / 1e6;

console.log(`With Spread: ${time1.toFixed(2)}ms`);
console.log(`Without Spread: ${time2.toFixed(2)}ms`);
console.log(`Improvement: ${((time1 - time2) / time1 * 100).toFixed(2)}%`);
