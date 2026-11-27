// DealSleuth entrypoint: copies app/ and screenshots/ into the output
// directory and writes dossier.json with the kit's buildDossier.
// Node 22, standard library only. Deterministic: same input, same bytes.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");

const appDir = join(repoRoot, "app");
const shotsDir = join(repoRoot, "screenshots");

if (!existsSync(appDir)) throw new Error(`missing app/ in ${repoRoot}`);
if (!existsSync(shotsDir)) throw new Error(`missing screenshots/ in ${repoRoot}`);

// Start from a clean output directory so a second run writes the same bytes.
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

cpSync(appDir, join(outDir, "app"), { recursive: true });
cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
});

writeFileSync(join(outDir, "dossier.json"), dossier);

// Small summary so a human running this sees what was handed in.
const appFiles = readdirSync(appDir);
const shotFiles = readdirSync(shotsDir);
console.log(
  `wrote ${outDir}: app/ ${appFiles.length} files, screenshots/ ${shotFiles.length} files, dossier.json ${dossier.length} bytes`,
);
