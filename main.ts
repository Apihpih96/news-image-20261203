// Copies the entry image (entry.png) to the make.fun output directory.
// Node 22, standard library only, no network.
import { mkdirSync, copyFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const src = join(dirname(fileURLToPath(import.meta.url)), "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const dst = join(outDir, "entry.png");
copyFileSync(src, dst);
const bytes = statSync(dst).size;
console.log(`Copied entry.png to ${dst} (${bytes} bytes)`);
