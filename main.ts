// Entry point for Twinframe: The Collector's Eye (Spot the Difference)
// Node 22 standard library only. Copies game/ and screenshots/ to the output
// directory and generates dossier.json using the vendored makefun-game library.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DossierError,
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

function runSubmissionPackager(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyDirectory(join(REPO_ROOT, 'game'), join(OUTPUT_DIR, 'game'));
  copyDirectory(join(REPO_ROOT, 'screenshots'), join(OUTPUT_DIR, 'screenshots'));

  try {
    const dossierJson = buildDossier(OUTPUT_DIR, GATE_CAPS);
    writeFileSync(join(OUTPUT_DIR, 'dossier.json'), dossierJson);
  } catch (error) {
    if (error instanceof DossierError) {
      console.error(`Dossier validation failed: ${error.message}`);
      process.exitCode = 1;
      return;
    }
    throw error;
  }
}

runSubmissionPackager();
