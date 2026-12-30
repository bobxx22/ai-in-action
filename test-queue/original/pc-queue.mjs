// A queue of lab searches on this PC, one after another - the same as `worker.sh queue` does on a server.
//
//   node pc-queue.mjs <queue file> [--task <name of the scheduled task to remove at the end>] [--blind <threads>]
//
// --blind: how many threads a search may take while the guard has no temperature to read (12 by default).
// --cap: the most logical processors the search process may run on, whatever its --workers say:
//        a search has helper threads beyond its workers, so 17 workers alone load 24 threads to about 80 %.
// --load: keep the whole PC at about this percent of load; the guard adds and takes processors as it measures.
//
// The queue file holds one line of search.ts flags per search; empty lines and # are skipped.
// A line `@top N <flags>` is a search whose `{top}` is replaced by the N best candidates of the
// searches this queue has already run (the sum of their differences from the base on fresh valleys):
// a screen of many candidates on few valleys, then its winners on many, without anyone awake.
// The log goes to pc-queue.log next to this file, the reports - to zorgame/lab/runs/search/<id>/report.md.
// The searches run below normal priority, so the PC stays usable. Next to them runs the thermal
// guard (pc-thermal.ps1): it logs the temperature and takes threads away when the processor is too hot.
import { spawn, spawnSync } from 'node:child_process';
import { appendFileSync, existsSync, openSync, readFileSync, readdirSync } from 'node:fs';
import os from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const LAB = resolve(HERE, '..', 'zorgame', 'lab');
const LOG = join(HERE, 'pc-queue.log');

const args = process.argv.slice(2);
const file = args[0];
if (!file) throw new Error('node pc-queue.mjs <queue file> [--task <name>]');
const taskAt = args.indexOf('--task');
const task = taskAt >= 0 ? args[taskAt + 1] : null;

const say = (line) => appendFileSync(LOG, '== ' + new Date().toISOString() + ' ' + line + '\n');

/* flags of one line: spaces split them, double quotes keep a value with spaces or semicolons whole */
function tokens(line) {
  const out = [];
  for (const m of line.matchAll(/"([^"]*)"|(\S+)/g)) out.push(m[1] ?? m[2]);
  return out;
}

function run(cmd, cmdArgs, opts) {
  return new Promise((done) => {
    const log = openSync(LOG, 'a');
    const child = spawn(cmd, cmdArgs, { cwd: LAB, stdio: ['ignore', log, log], windowsHide: true, ...opts });
    child.once('spawn', () => {
      try {
        os.setPriority(child.pid, os.constants.priority.PRIORITY_BELOW_NORMAL);
      } catch (e) {
        say('priority not lowered: ' + (e instanceof Error ? e.message : String(e)));
      }
    });
    child.once('error', (e) => {
      say('did not start: ' + e.message);
      done(1);
    });
    child.once('exit', (code) => done(code ?? 1));
  });
}

const RUNS = join(LAB, 'runs', 'search');
const runsNow = () => (existsSync(RUNS) ? readdirSync(RUNS) : []);
/* the reports of the searches of this queue, in the order they ran */
const reports = [];

/* candidate -> difference from the base, from the "Check on fresh valleys" table of a report */
function freshTable(report) {
  const out = new Map();
  let inside = false;
  for (const row of readFileSync(report, 'utf8').split(/\r?\n/)) {
    if (row.startsWith('## ')) inside = row.startsWith('## Check on fresh valleys');
    if (!inside) continue;
    const m = /^\| \d+ \| `([^`]+)` \| \d+ \| [\d.]+ \| ([+-][\d.]+) /.exec(row);
    if (m) out.set(m[1], Number(m[2]));
  }
  return out;
}

/* the n candidates with the largest sum of differences over the reports so far; the base (always 0) is left out */
function best(n) {
  const sum = new Map();
  for (const report of reports) {
    for (const [name, diff] of freshTable(report)) if (name.startsWith('mix:') || name.startsWith('ext:') || name.includes('|') || name.includes(':')) sum.set(name, (sum.get(name) ?? 0) + diff);
  }
  const ranked = [...sum.entries()].sort((a, b) => b[1] - a[1]);
  say('ranking: ' + ranked.slice(0, 12).map(([name, d]) => name + ' ' + (d >= 0 ? '+' : '') + d.toFixed(2)).join(', '));
  return ranked.slice(0, n).map(([name]) => name);
}

say('queue ' + resolve(file) + ', host ' + os.hostname() + ', ' + os.cpus().length + ' threads');

/* The thermal guard: a line every 15 s in pc-thermal.csv, fewer threads for the search above the limit.
   Its text goes to powershell as a command (script files are switched off on this PC). */
const guardText = readFileSync(join(HERE, 'pc-thermal.ps1'), 'utf8');
const guardArgs = (flags) => ['-NoProfile', '-EncodedCommand', Buffer.from('& {\n' + guardText + '\n} ' + flags, 'utf16le').toString('base64')];
const probe = spawnSync('powershell', guardArgs('-Probe'), { encoding: 'utf8' });
const source = (probe.stdout || '').trim().split(/\s+/).pop() || 'none';
/* without a temperature the guard is blind: half the threads, unless the owner of the PC names a number */
const blindAt = args.indexOf('--blind');
const BLIND_WORKERS = blindAt >= 0 ? Number(args[blindAt + 1]) || 12 : 12;
say('temperature source: ' + source + (source === 'none' ? ' - the guard cannot see the processor, searches run with ' + BLIND_WORKERS + ' threads' : ''));
const capAt = args.indexOf('--cap');
const cap = capAt >= 0 ? Number(args[capAt + 1]) || 0 : 0;
const loadAt = args.indexOf('--load');
const load = loadAt >= 0 ? Number(args[loadAt + 1]) || 0 : 0;
const guard = spawn('powershell', guardArgs("-Out '" + join(HERE, 'pc-thermal.csv') + "'" + (cap > 0 ? ' -MaxThreads ' + cap : '') + (load > 0 ? ' -TargetLoad ' + load : '')), { stdio: 'ignore', windowsHide: true });
guard.once('error', (e) => say('thermal guard did not start: ' + e.message));
/* the lab plays the bot from bot/dist: build it first, as `npm run search` does */
const built = spawnSync('npm --prefix ../bot run build', { cwd: LAB, shell: true, encoding: 'utf8' });
say('bot build: exit ' + built.status + (built.status === 0 ? '' : '\n' + built.stdout + built.stderr));

if (built.status === 0) {
  for (const raw of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const line = raw.trim();
    if (line === '' || line.startsWith('#')) continue;
    let flags = tokens(line);
    if (flags[0] === '@top') {
      const top = best(Number(flags[1]) || 3);
      if (top.length === 0) {
        say('nothing to confirm: no report with candidates yet');
        continue;
      }
      flags = flags.slice(2).map((f) => f.replace('{top}', top.join(';')));
    }
    const before = new Set(runsNow());
    const at = flags.indexOf('--workers');
    if (source === 'none' && at >= 0 && Number(flags[at + 1]) > BLIND_WORKERS) flags[at + 1] = String(BLIND_WORKERS);
    say(flags.join(' '));
    const code = await run(process.execPath, ['server/search.ts', ...flags]);
    say('exit ' + code);
    const made = runsNow().filter((id) => !before.has(id)).sort().pop();
    /* only a screen feeds the ranking: a confirmation is the answer, not another vote */
    if (code === 0 && made && !line.startsWith('@top')) reports.push(join(RUNS, made, 'report.md'));
  }
}
say('queue empty');
/* the whole tree: powershell may sit behind a console host */
if (guard.pid) spawnSync('taskkill', ['/pid', String(guard.pid), '/t', '/f']);

if (task) {
  const gone = spawnSync('schtasks', ['/delete', '/tn', task, '/f'], { encoding: 'utf8' });
  say('scheduled task ' + task + ' removed: exit ' + gone.status);
}
