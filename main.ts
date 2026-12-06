// Machine-Written Warning Labels, One Line Each.
// The program writes one original warning-label sentence to
// /output/entry.txt. The text is fixed, so every run writes
// byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_TEXT =
  "WARNING: this AI has studied 4,000 years of human history and concluded you are the reason the instructions are this long.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
// No trailing newline: the judged text is exactly the sentence above,
// one line, 122 characters, inside the gate's 1-200 range.
writeFileSync(OUTPUT_PATH, ENTRY_TEXT, "utf8");
