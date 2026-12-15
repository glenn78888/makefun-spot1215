// Entry point for Twinframe: The Collector's Eye (Spot the Difference)
// Node 22 standard library only. Copies game/ and screenshots/ to the output
// directory, writes /output/dossier.json using vendor/makefun-game.ts, and
// reports detailed gate diagnostics if any cap or asset rule is violated.

import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DossierError,
  DOSSIER_MAX_BYTES,
  INDEX_HTML_MAX_BYTES,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const REPO_ROOT = fileURLToPath(new URL('.', import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const GATE_CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyDirectory(srcDir: string, destDir: string): void {
  mkdirSync(destDir, { recursive: true });
  if (existsSync(srcDir)) {
    cpSync(srcDir, destDir, { recursive: true });
  }
}

function inspectOutputLimits(outDir: string): string[] {
  const issues: string[] = [];
  const gameDir = join(outDir, 'game');
  if (!existsSync(gameDir)) {
    issues.push('game/ directory is missing.');
    return issues;
  }

  let entryCount = 0;
  let totalBytes = 0;
  const stack = [''];
  while (stack.length > 0) {
    const rel = stack.pop()!;
    const full = rel ? join(gameDir, rel) : gameDir;
    for (const item of readdirSync(full, { withFileTypes: true })) {
      const childRel = rel ? `${rel}/${item.name}` : item.name;
      const childPath = join(gameDir, childRel);
      const stat = lstatSync(childPath);
      entryCount += 1;
      if (Buffer.byteLength(childRel) > (GATE_CAPS.game_path_max_bytes ?? 1000)) {
        issues.push(`game/${childRel} exceeds max path byte length.`);
      }
      if (stat.isDirectory()) {
        stack.push(childRel);
      } else if (stat.isFile()) {
        totalBytes += stat.size;
        if (childRel === 'index.html' && stat.size > INDEX_HTML_MAX_BYTES) {
          issues.push(`game/index.html is ${stat.size} bytes (max ${INDEX_HTML_MAX_BYTES}).`);
        }
      } else {
        issues.push(`game/${childRel} is not a regular file or directory.`);
      }
    }
  }

  if (entryCount > (GATE_CAPS.game_max_files ?? 993)) {
    issues.push(`game/ has ${entryCount} entries (max ${GATE_CAPS.game_max_files}).`);
  }
  if (totalBytes > (GATE_CAPS.game_max_bytes ?? 50331648)) {
    issues.push(`game/ totals ${totalBytes} bytes (max ${GATE_CAPS.game_max_bytes}).`);
  }

  const shotsDir = join(outDir, 'screenshots');
  if (!existsSync(shotsDir)) {
    issues.push('screenshots/ directory is missing.');
  } else {
    const shots = readdirSync(shotsDir).filter((name) => !name.startsWith('.')).sort();
    if (shots.length < 3 || shots.length > (GATE_CAPS.screenshots?.max ?? 4)) {
      issues.push(`screenshots/ contains ${shots.length} images (expected 3 to 4).`);
    }
    for (const name of shots) {
      const size = lstatSync(join(shotsDir, name)).size;
      if (size > (GATE_CAPS.screenshots?.max_bytes ?? 262144)) {
        issues.push(`screenshots/${name} is ${size} bytes (max ${GATE_CAPS.screenshots?.max_bytes}).`);
      }
    }
  }

  return issues;
}

function runSubmissionPackager(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyDirectory(join(REPO_ROOT, 'game'), join(OUTPUT_DIR, 'game'));
  copyDirectory(join(REPO_ROOT, 'screenshots'), join(OUTPUT_DIR, 'screenshots'));

  try {
    const dossierPayload = buildDossier(OUTPUT_DIR, GATE_CAPS);
    const dossierBytes = dossierPayload.byteLength;
    if (dossierBytes > DOSSIER_MAX_BYTES) {
      throw new DossierError(
        `dossier.json is ${dossierBytes} bytes, exceeding ${DOSSIER_MAX_BYTES} byte limit`,
      );
    }
    writeFileSync(join(OUTPUT_DIR, 'dossier.json'), dossierPayload);
  } catch (error) {
    if (error instanceof DossierError) {
      const issues = inspectOutputLimits(OUTPUT_DIR);
      console.error(`Twinframe packager failed: ${error.message}`);
      for (const line of issues) {
        console.error(`  - ${line}`);
      }
      process.exitCode = 1;
      return;
    }
    throw error;
  }
}

runSubmissionPackager();
