// Coral Coast Kart — hand-in program for make.fun's kart racer bounty
// (best-kart-racer-game-20261222-1600).
//
// The grader runs `node main.ts` (Node 22.18+, TypeScript as-is, standard
// library only) with MAKEFUN_OUTPUT_DIR pointing at the output directory
// (/output in the grader's container). This program copies the playable
// game/ and the screenshots/ beside this file into that directory and
// writes dossier.json with the kit's vendored library
// (vendor/makefun-game.ts, copied byte-for-byte from the competition kit):
// the screenshots plus an outline of the source, which is what the AI
// judge compares entries by. Output is deterministic; no network.
//
// Run it locally the same way:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play the game by opening game/index.html in a desktop browser.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps, as published in the kit starter's main.ts.
// Only text_max_bytes shapes the dossier bytes; the rest refuse an entry
// the scorer would refuse (more than 4 screenshots, one over 256 KiB,
// more than 993 entries under game/, game/ over 48 MiB, a path over
// 1000 bytes).
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function fail(message: string): never {
  console.error('main.ts: ' + message);
  process.exit(1);
}

if (!existsSync(join(here, 'game', 'index.html'))) {
  fail('game/index.html is missing — the playable game must live under game/');
}
const shotsDir = join(here, 'screenshots');
const shots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((name) => !name.startsWith('.')).sort()
  : [];
if (shots.length < 3 || shots.length > caps.screenshots.max) {
  fail('screenshots/ must hold 3 or 4 screenshots, found ' + shots.length);
}
for (const shot of shots) {
  const size = statSync(join(shotsDir, shot)).size;
  if (size > caps.screenshots.max_bytes) {
    fail('screenshots/' + shot + ' is ' + size + ' bytes, over the 256 KiB cap');
  }
}

// Start from a clean copy so repeat runs hand in identical bytes.
rmSync(join(out, 'game'), { recursive: true, force: true });
rmSync(join(out, 'screenshots'), { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log('wrote ' + join(out, 'dossier.json') + ' (' + dossier.length + ' bytes)');
  console.log('game: game/index.html · screenshots: ' + shots.join(', '));
} catch (err) {
  if (err instanceof DossierError) fail(err.message);
  throw err;
}
