// A toy test, so you can see the list work: 8 invented versions, each with a hidden strength.
// A short test is noisy, a long one is close to the truth. Replace this file with your own test:
// anything that prints "score: <number>".
const name = process.argv[2];
const matches = Number(process.argv[3] ?? 20);
const seed = process.argv[4] ?? 'first';
const strength = { v1: 5.0, v2: 5.3, v3: 4.6, v4: 5.1, v5: 4.4, v6: 5.2, v7: 4.8, v8: 4.9 }[name];
if (strength === undefined) throw new Error(`no version ${name}`);

let state = [...`${name}/${seed}`].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
const random = () => {
  state = (state + 0x6d2b79f5) >>> 0;
  let t = Math.imul(state ^ (state >>> 15), 1 | state);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
let sum = 0;
for (let i = 0; i < matches; i++) sum += strength + (random() + random() + random() - 1.5) * 4;
console.log(`${name}: ${matches} matches`);
console.log(`score: ${(sum / matches).toFixed(2)}`);
