// Entry for the make.fun "Midnight Toast Recipe" bounty
// (u-carbon-forge-the-midnight-toast-recipe-contest-561c0226).
//
// Reads entry.txt from the bot directory, checks it is one line of
// 1-600 characters, and copies it byte-for-byte to the output directory.
//
// Node 22, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(botDir, "output");

const text = readFileSync(join(botDir, "entry.txt"), "utf8");
if (text.length < 1 || text.length > 600 || text.includes("\n") || text.trim().length === 0) {
  console.error(`entry.txt must be one line, 1-600 characters, not whitespace-only (got ${text.length} characters)`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text);
