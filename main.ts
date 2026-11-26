// Entry point for the "Best Household Budget Site" make.fun submission.
//
// What this script does, in plain terms:
//   1. Finds the repository root (the folder this file lives in).
//   2. Works out where the packaged output should go
//      (MAKEFUN_OUTPUT_DIR, or /output when that is unset).
//   3. Copies the finished static site (app/) into the output folder,
//      along with any screenshots the repo already holds.
//   4. Asks the kit's dossier builder to describe everything that was
//      packaged and writes that description to dossier.json.
//
// Only the Node standard library is used, plus the kit-provided
// buildDossier helper. Nothing here reaches the network, and running
// the script twice produces byte-identical output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The repository root is simply the directory holding this file.
const repoRoot = fileURLToPath(new URL('.', import.meta.url));

// The harness tells us where to put the package; /output is the
// fallback when it does not say.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Limits the dossier builder applies to the packaged site. These are
// the kit's own caps, passed through unchanged.
const dossierLimits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

// Copy one directory tree into another, creating the destination first.
function copyTree(source: string, destination: string): void {
  mkdirSync(destination, { recursive: true });
  cpSync(source, destination, { recursive: true });
}

function main(): void {
  // A site without its entry page is not a site at all. Fail loudly
  // and name the missing file instead of packaging an empty shell.
  const entryPage = join(repoRoot, 'app', 'index.html');
  if (!existsSync(entryPage)) {
    throw new Error(`Missing site entry page: ${entryPage}`);
  }

  mkdirSync(outDir, { recursive: true });

  // The site itself.
  copyTree(join(repoRoot, 'app'), join(outDir, 'app'));

  // Screenshots are optional: the folder is always created in the
  // output, and filled only when the repo actually has any.
  const shotsOut = join(outDir, 'screenshots');
  mkdirSync(shotsOut, { recursive: true });
  const shotsIn = join(repoRoot, 'screenshots');
  if (existsSync(shotsIn)) {
    cpSync(shotsIn, shotsOut, { recursive: true });
  }

  // Describe the package and record that description alongside it.
  // buildDossier returns the dossier document itself (its bytes), so
  // write it out exactly as returned: re-serialising it would corrupt
  // it into an index-mapped object instead of the document.
  const dossier = buildDossier(outDir, dossierLimits);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
}

main();
