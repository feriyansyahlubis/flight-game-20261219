// EMBERWAKE — make.fun entry program (Node 22, no build step, no dependencies).
//
// Copies game/ and screenshots/ from this repository into the output directory
// (env MAKEFUN_OUTPUT_DIR, default /output) and writes dossier.json there using
// the vendored make.fun game library. Deterministic: two runs over the same
// repository produce byte-identical output, and it finishes in well under 5 s.
//
// The output directory itself is a grader mount point: its CONTENTS are emptied
// child by child, but the directory is never removed or recreated.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// Create the output directory only if it does not already exist.
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });

// Empty the contents (each child), never the directory itself.
for (const child of readdirSync(outDir)) {
  rmSync(join(outDir, child), { recursive: true, force: true });
}

// Copy the playable game and its screenshots, preserving timestamps-free bytes.
for (const part of ['game', 'screenshots']) {
  cpSync(join(here, part), join(outDir, part), { recursive: true });
}

// Write the dossier the scorer recomputes from game/ + screenshots/.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);

console.log('EMBERWAKE dossier written to ' + join(outDir, 'dossier.json') +
  ' (' + dossier.length + ' bytes)');
