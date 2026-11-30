import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The alibi: reassure first, then reframe the outage as production skiving off.
const SETUP =
  "Good news: production isn't broken, it's face-down in the car park of the internet taking Friday off early. ";
// The punchline: the only incident response anyone is doing before Monday.
const PUNCHLINE = "I've put a traffic cone beside it until Monday.";
const ENTRY = SETUP + PUNCHLINE;

// Bounty spec (program/v1, judged text): 1-160 characters, UTF-8, single line, not whitespace-only.
const MIN_CHARS = 1;
const MAX_CHARS = 160;
// Every Unicode line terminator, not just CR/LF: VT, FF, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR.
const LINE_BREAK = /[\n\v\f\r\u0085\u2028\u2029]/u;

function validate(text: string): void {
  // Count Unicode code points, not UTF-16 code units.
  const length = Array.from(text).length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}`);
  }
  // Lone surrogates would be silently replaced with U+FFFD when encoded as UTF-8.
  if (!text.isWellFormed()) {
    throw new Error("entry must be well-formed Unicode (valid UTF-8)");
  }
  if (LINE_BREAK.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
}

validate(ENTRY);

// Write the entry plus exactly one trailing newline.

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
