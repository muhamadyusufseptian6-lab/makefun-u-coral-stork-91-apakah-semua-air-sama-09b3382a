// Entry for "Apakah semua air sama?" (make.fun, one line, Indonesian).
// Writes the winning one-liner to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Deterministic: the same bytes on every run, no input, no network, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Air mata asin, air hujan tawar, air galon mahal: semua air sama, cuma nasibnya beda-beda.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
