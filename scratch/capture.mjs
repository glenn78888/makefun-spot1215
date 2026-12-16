import { spawn, spawnSync } from 'node:child_process';
import { readFileSync, statSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 18084;
const shots = JSON.parse(readFileSync('shots.json', 'utf8'));

const server = spawn(process.execPath, ['serve.ts', '--port', String(PORT)], {
  stdio: ['ignore', 'pipe', 'pipe'],
});

await new Promise((resolve, reject) => {
  const timeout = setTimeout(() => reject(new Error('Server start timeout')), 5000);
  server.stdout.on('data', (chunk) => {
    if (chunk.toString().includes('listening')) {
      clearTimeout(timeout);
      resolve();
    }
  });
  server.stderr.on('data', (chunk) => process.stderr.write(chunk));
});

try {
  for (const shot of shots) {
    const tmpPng = join('scratch', `${shot.name}.png`);
    const outJpg = join('screenshots', shot.name);
    const url = `http://127.0.0.1:${PORT}/${shot.query}`;
    console.log(`Capturing ${shot.name} from ${url} ...`);

    const res = spawnSync(
      CHROME,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--user-data-dir=/tmp/twinframe-chrome-profile',
        '--hide-scrollbars',
        '--force-device-scale-factor=1',
        '--window-size=1280,720',
        '--virtual-time-budget=2200',
        `--screenshot=${tmpPng}`,
        url,
      ],
      { encoding: 'utf8', timeout: 30000 },
    );
    if (res.status !== 0) {
      throw new Error(`Chrome failed for ${shot.name}: ${res.stderr}`);
    }

    // Convert to crisp JPEG and ensure size <= 178 KiB so total dossier.json stays well under 1.5 MiB
    let quality = 82;
    while (quality >= 54) {
      const conv = spawnSync(
        'sips',
        ['-s', 'format', 'jpeg', '-s', 'formatOptions', String(quality), tmpPng, '--out', outJpg],
        { encoding: 'utf8' },
      );
      if (conv.status !== 0) {
        throw new Error(`sips failed for ${shot.name}: ${conv.stderr}`);
      }
      const bytes = statSync(outJpg).size;
      if (bytes <= 178000) {
        console.log(`  -> ${outJpg}: ${bytes} bytes (quality ${quality})`);
        break;
      }
      quality -= 5;
    }
    try {
      unlinkSync(tmpPng);
    } catch {}
  }
} finally {
  server.kill('SIGTERM');
}
