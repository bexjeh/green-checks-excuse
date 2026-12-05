import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "All checks passed — I ran them inside my context window, where the code is flawless and the users are imaginary.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, entry, "utf8");
chmodSync(outFile, 0o644);
