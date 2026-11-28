// StatAtlas hand-in: move the static site and its screenshots into the
// grader's output directory, then write the dossier the judge reads.
//
// The site itself is plain static files under app/ — one page, one
// stylesheet, three small ES modules and the data — and loads nothing over
// the network. This program only copies files and asks the vendored make.fun
// library to summarise them, so two runs write the same bytes both times.
//
// Run it outside the grader with:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
// (inside the grader, /output is the destination.)

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Where the repository lives on disk, and where the entry goes.
const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Self-check before copying anything: the hand-in is worthless without the
// site's entry page and its screenshots, so fail loudly instead of handing
// in an empty output directory.
const required = [join(repoDir, 'app', 'index.html'), join(repoDir, 'app', 'data.js')];
for (const file of required) {
  if (!existsSync(file)) throw new Error(`missing required site file: ${file}`);
}
const shotDir = join(repoDir, 'screenshots');
const shots = existsSync(shotDir) ? readdirSync(shotDir).filter((n) => !n.startsWith('.')) : [];
if (shots.length < 3 || shots.length > 4) {
  throw new Error(`expected 3 or 4 screenshots, found ${shots.length}`);
}

mkdirSync(outDir, { recursive: true });
cpSync(join(repoDir, 'app'), join(outDir, 'app'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoDir, 'screenshots'))) {
  cpSync(join(repoDir, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

// The scorer's own caps, from the kit's reference/gate.json. Only
// text_max_bytes shapes the bytes; the others refuse an entry the scorer
// would refuse (more than 4 screenshots or one over 256 KiB; more than 993
// files and directories in app/ or 16 MiB of app files: app/ counts beside
// /output's own 1000-entry cap, its screenshots/ and dossier.json).
writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
