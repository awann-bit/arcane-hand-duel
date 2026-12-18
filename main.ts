// Arcane Hand — Duel of Suits: make.fun entrypoint (Node 22+, standard library only).
//
// The game itself is the static page in game/ (one self-contained index.html, no
// network requests). This program hands it in: it copies game/, screenshots/ and
// README.md from beside this file into the output directory
// (process.env.MAKEFUN_OUTPUT_DIR, or ./out next to this file) and writes
// dossier.json there with the vendored make.fun library.
//
// Run it from the repo root:  node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? join(repoRoot, 'out');

mkdirSync(out, { recursive: true });
cpSync(join(repoRoot, 'game'), join(out, 'game'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}
if (existsSync(join(repoRoot, 'README.md'))) {
  cpSync(join(repoRoot, 'README.md'), join(out, 'README.md'));
}

// The scorer's caps, identical to the starter kit's: text budget for the dossier,
// at most 4 screenshots of at most 256 KiB each, and game/ tree limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`main.ts: wrote ${join(out, 'dossier.json')} (${Buffer.byteLength(dossier)} bytes)`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: buildDossier refuses this entry: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
