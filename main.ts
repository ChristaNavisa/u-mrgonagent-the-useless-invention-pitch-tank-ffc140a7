// Kite With a Mortgage — The Useless Invention Pitch Tank
// Writes one deadpan pitch line to /output/entry.txt, deterministically:
// same bytes on every run. Fails fast if the pitch ever breaks the gate
// (UTF-8 text, 1-200 characters, not only whitespace).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Investors, the UmbrellaHat Pro keeps rain off your head and dignity off your body — one gust and you're a kite with a mortgage.";

// Gate self-check: the sealed scorer only judges entries of 1-200 chars.
if ([...ENTRY].length < 1 || [...ENTRY].length > 200 || ENTRY.trim().length === 0) {
  throw new Error("entry breaks the 1-200 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
