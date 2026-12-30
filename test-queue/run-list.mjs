// Run tests from a list one by one, then give the best versions a longer test.
//
//   node run-list.mjs example/list.txt
//
// One test per line:     name | command
// The second round:      @top 3 | command with {name}      (the 3 best of the round before)
// A test prints its result as a line like "score: 12.5". Higher is better.
// Several tests with the same name in one round are added up. Empty lines and # are skipped.
//
// Progress is saved after every test in progress.json next to the list. If the PC restarts,
// run the same command again: finished tests are skipped. Delete progress.json to start over.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import { dirname, join, resolve } from 'node:path';

const file = process.argv[2];
if (!file) {
  console.log('node run-list.mjs <list.txt>');
  process.exit(1);
}
const list = resolve(file);
const here = dirname(list);
const saved = join(here, 'progress.json');
const done = existsSync(saved) ? JSON.parse(readFileSync(saved, 'utf8')) : {};
mkdirSync(join(here, 'logs'), { recursive: true });

/* one test: its output goes to a log file, the last "score:" line is the result */
function run(command, log) {
  return new Promise((finish) => {
    const started = Date.now();
    let out = '';
    const child = spawn(command, { cwd: here, shell: true, windowsHide: true });
    child.once('spawn', () => {
      // below normal priority: the PC stays usable while the list runs
      try { os.setPriority(child.pid, os.constants.priority.PRIORITY_BELOW_NORMAL); } catch { /* not allowed here */ }
    });
    child.stdout.on('data', (d) => (out += d));
    child.stderr.on('data', (d) => (out += d));
    child.once('error', (e) => (out += e.message));
    child.once('close', (code) => {
      writeFileSync(log, out);
      const scores = [...out.matchAll(/^score:\s*(-?\d+(?:\.\d+)?)/gm)];
      const score = code === 0 && scores.length > 0 ? Number(scores.at(-1)[1]) : null;
      finish({ score, seconds: (Date.now() - started) / 1000 });
    });
  });
}

const lines = readFileSync(list, 'utf8').split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
let round = 1;
let scores = new Map(); // name -> sum of scores in this round
const table = [];
let n = 0;

async function test(name, command) {
  n += 1;
  const key = `${round} | ${name} | ${command}`;
  const old = done[key];
  const r = old ?? (await run(command, join(here, 'logs', `${n}-${name}.log`)));
  if (!old) {
    done[key] = r;
    writeFileSync(saved, JSON.stringify(done, null, 1));
  }
  if (r.score !== null) scores.set(name, (scores.get(name) ?? 0) + r.score);
  table.push([round, name, r.score ?? 'failed', r.seconds.toFixed(1), command]);
  console.log(`round ${round}  ${name.padEnd(12)} ${r.score === null ? 'FAILED, see the log' : r.score}${old ? '  (done before)' : ''}`);
}

const ranked = () => [...scores.entries()].sort((a, b) => b[1] - a[1]);

for (const line of lines) {
  const at = line.indexOf('|');
  if (at < 0) throw new Error(`no "|" in the line: ${line}`);
  const left = line.slice(0, at).trim();
  const command = line.slice(at + 1).trim();
  const top = /^@top\s+(\d+)$/.exec(left);
  if (!top) {
    await test(left, command);
    continue;
  }
  const best = ranked().slice(0, Number(top[1])).map(([name]) => name);
  console.log(`\nbest of round ${round}: ${best.join(', ')}\n`);
  round += 1;
  scores = new Map();
  for (const name of best) await test(name, command.replaceAll('{name}', name));
}

const csv = [['round', 'name', 'score', 'seconds', 'command'], ...table].map((r) => r.map((c) => (/[",]/.test(String(c)) ? `"${String(c).replaceAll('"', '""')}"` : c)).join(','));
writeFileSync(join(here, 'results.csv'), csv.join('\n') + '\n');
const winner = ranked()[0];
console.log(winner ? `\nwinner: ${winner[0]} (${winner[1]}). The table is in results.csv` : '\nno test gave a score');
