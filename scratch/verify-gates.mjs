// Local self-verification of all 5 gate criteria from BRIEF.md:
// 1. game_files  2. references  3. screenshots  4. dossier_matches  5. js_parses

import { lstatSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { buildDossier } from '../vendor/makefun-game.ts';

const outDir = resolve('out');
const gameDir = join(outDir, 'game');
const shotsDir = join(outDir, 'screenshots');

const results = [];

// 1. game_files
{
  let entries = 0;
  let totalBytes = 0;
  let badType = [];
  let badPaths = [];
  const stack = [''];
  while (stack.length > 0) {
    const rel = stack.pop();
    const cur = rel ? join(gameDir, rel) : gameDir;
    for (const d of readdirSync(cur, { withFileTypes: true })) {
      const childRel = rel ? `${rel}/${d.name}` : d.name;
      const st = lstatSync(join(gameDir, childRel));
      entries++;
      if (Buffer.byteLength(childRel) > 1000) badPaths.push(childRel);
      if (st.isDirectory()) stack.push(childRel);
      else if (st.isFile()) totalBytes += st.size;
      else badType.push(childRel);
    }
  }
  const idxBytes = lstatSync(join(gameDir, 'index.html')).size;
  const ok = entries <= 993 && totalBytes <= 50331648 && idxBytes <= 1048576 && badType.length === 0 && badPaths.length === 0;
  results.push({ name: 'game_files', ok, detail: `${entries} entries, ${totalBytes} bytes, index.html=${idxBytes} bytes` });
}

// 2. references (static offline check across HTML and reachable JS modules)
{
  const html = readFileSync(join(gameDir, 'index.html'), 'utf8');
  const refs = [];
  for (const m of html.matchAll(/(?:src|href)=["']([^"']+)["']/g)) {
    refs.push({ from: 'index.html', target: m[1] });
  }
  const jsFiles = [];
  const walkJs = (rel = '') => {
    const cur = rel ? join(gameDir, rel) : gameDir;
    for (const d of readdirSync(cur, { withFileTypes: true })) {
      const child = rel ? `${rel}/${d.name}` : d.name;
      if (d.isDirectory()) walkJs(child);
      else if (d.name.endsWith('.js') || d.name.endsWith('.mjs')) jsFiles.push(child);
    }
  };
  walkJs();
  for (const jf of jsFiles) {
    const src = readFileSync(join(gameDir, jf), 'utf8');
    for (const m of src.matchAll(/\b(?:import|export)\s+(?:[^'"]+\s+from\s+)?["']([^"']+)["']/g)) {
      refs.push({ from: jf, target: m[1] });
    }
    if (/(?:https?:|\/\/[a-z0-9])/i.test(src)) {
      refs.push({ from: jf, target: 'NETWORK_URL_DETECTED' });
    }
  }
  const broken = [];
  for (const r of refs) {
    if (r.target.startsWith('data:')) continue;
    if (/^(?:https?:|\/\/)/i.test(r.target) || r.target === 'NETWORK_URL_DETECTED') {
      broken.push(`${r.from} -> ${r.target}`);
      continue;
    }
    const baseDir = dirname(join(gameDir, r.from));
    const resolved = r.target.startsWith('/') ? resolve(gameDir, r.target.slice(1)) : resolve(baseDir, r.target);
    if (!resolved.startsWith(gameDir + '/') || !lstatSync(resolved, { throwIfNoEntry: false })?.isFile()) {
      broken.push(`${r.from} -> ${r.target}`);
    }
  }
  results.push({ name: 'references', ok: broken.length === 0, detail: `${refs.length} checked, ${broken.length} broken ${broken.join(', ')}` });
}

// 3. screenshots
{
  const shots = readdirSync(shotsDir).filter((n) => !n.startsWith('.')).sort();
  const issues = [];
  if (shots.length < 3 || shots.length > 4) issues.push(`count=${shots.length}`);
  for (const name of shots) {
    if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) issues.push(`bad name ${name}`);
    const p = join(shotsDir, name);
    const bytes = lstatSync(p).size;
    if (bytes > 262144) issues.push(`${name} too big (${bytes})`);
    const sips = spawnSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', p], { encoding: 'utf8' }).stdout;
    const w = Number(/pixelWidth:\s*(\d+)/.exec(sips)?.[1]);
    const h = Number(/pixelHeight:\s*(\d+)/.exec(sips)?.[1]);
    const longSide = Math.max(w, h);
    const shortSide = Math.min(w, h);
    if (longSide > 1280 || shortSide < 480) issues.push(`${name} dims ${w}x${h}`);
  }
  results.push({ name: 'screenshots', ok: issues.length === 0, detail: `${shots.length} valid images (${shots.join(', ')})` });
}

// 4. dossier_matches
{
  const caps = {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  };
  const expected = Buffer.from(buildDossier(outDir, caps));
  const actual = readFileSync(join(outDir, 'dossier.json'));
  const bytes = actual.byteLength;
  const ok = expected.equals(actual) && bytes <= 1572864;
  results.push({ name: 'dossier_matches', ok, detail: `byte-exact=${expected.equals(actual)}, size=${bytes} bytes (max 1572864)` });
}

// 5. js_parses
{
  const failures = [];
  const walk = (rel = '') => {
    const cur = rel ? join(gameDir, rel) : gameDir;
    for (const d of readdirSync(cur, { withFileTypes: true })) {
      const child = rel ? `${rel}/${d.name}` : d.name;
      if (d.isDirectory()) walk(child);
      else if (extname(d.name) === '.js' || extname(d.name) === '.mjs') {
        const res = spawnSync(process.execPath, ['--check', join(gameDir, child)], { encoding: 'utf8' });
        if (res.status !== 0) failures.push(`${child}: ${res.stderr}`);
      }
    }
  };
  walk();
  results.push({ name: 'js_parses', ok: failures.length === 0, detail: failures.length === 0 ? 'all ES modules parse cleanly' : failures[0] });
}

let allOk = true;
for (const r of results) {
  console.log(`${r.ok ? 'PASS' : 'FAIL'} ${r.name}: ${r.detail}`);
  if (!r.ok) allOk = false;
}
process.exit(allOk ? 0 : 1);
