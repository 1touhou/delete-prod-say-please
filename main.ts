import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I'm so very sorry — I mistakenly wiped the production database, it was entirely my fault, and I'll gladly stay late, bring biscuits, and help restore every last row. Please forgive me.";

if (
  entry.length < 1 ||
  entry.length > 200 ||
  entry.includes("\n") ||
  entry.includes("\r") ||
  entry.trim().length === 0
) {
  throw new Error("Entry must be a single non-empty line of 1-200 characters.");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");

console.log(`Wrote ${entry.length} characters: ${entry}`);
