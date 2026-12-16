// The Verdigris Observatory — Spot the Twin (make.fun entry program).
//
// The game itself is the static page in game/ (one self-contained
// index.html, procedural canvas art, no network, no assets). This
// program is only the courier: it copies game/ and screenshots/ into
// the output directory and writes dossier.json there using the kit's
// vendored buildDossier, under the same caps the grader applies.
//
// Run it the way the grader does, or locally with an override:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play it locally with:  node serve.ts   (then open the printed URL)

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Caps mirrored from the competition gate: the dossier text budget,
// at most 4 screenshots of 256 KiB, and the game tree limits that
// share the output directory's entry/byte budget.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function handIn(): void {
  if (!existsSync(join(root, 'game', 'index.html'))) {
    throw new Error('game/index.html is missing — nothing to hand in');
  }
  mkdirSync(outDir, { recursive: true });
  cpSync(join(root, 'game'), join(outDir, 'game'), { recursive: true });
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });
  if (existsSync(join(root, 'screenshots'))) {
    cpSync(join(root, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
  }
  writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
}

try {
  handIn();
  console.log('dossier.json written to ' + outDir);
} catch (err) {
  if (err instanceof DossierError) {
    // The grader keeps this output from us, so a local run is where a
    // refusal must be readable: name the cap that refused us.
    console.error('main.ts: buildDossier refused this entry: ' + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
