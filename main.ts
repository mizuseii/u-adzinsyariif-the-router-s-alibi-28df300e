// The Router's Alibi — one funny line, spoken by a WiFi router explaining
// why it dropped the connection at exactly the worst possible moment.
// Writes the line to /output/entry.txt (UTF-8, 1-140 chars, no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I dropped you mid-interview because you never once thanked me for the WiFi, and honestly, I needed you to feel my absence.";

// Gate guard: the sealed scorer only accepts UTF-8 text of 1-140 chars,
// not only whitespace, on a single line. Refuse to write anything invalid.
const line = ENTRY.trim();
if (line.length < 1 || line.length > 140 || /\n/.test(line)) {
  throw new Error(`entry invalid: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
