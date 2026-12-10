// One Line for 2027: Bitcoin and AI — a make.fun program/v1 entry.
//
// The competition asks for ONE line, at most 200 characters: an honest,
// checkable prediction about Bitcoin and AI agents in 2027. The judge
// (z-ai/glm-5.3-flash, pairwise) prefers the line that is plainly on
// subject, honestly hedged rather than hyped, specific enough that the
// end of 2027 could prove it right or wrong, and sharp enough to
// remember. Entrants can aim for a bold, checkable call or a quiet and
// precise one; vague hedging on both sides loses.
//
// The entry, chosen by a 10-candidate pairwise duel against that brief:
// "By December 2027, at least one AI agent will hold bitcoin in its own
// wallet and pay for compute without a human ever touching the keys."
// It won because it is one crisp, fully checkable mechanism — a single
// agent, its own wallet, paying for compute, no human touching the keys
// — with an honest hedge ("at least one") instead of hype, and no
// unverifiable attribution. The beaten candidates: the "three listed
// companies disclose AI treasury agents" call (precise and countable,
// but bureaucratic and less memorable), the prompt-injection loss call
// (memorable, but its "most-cited safety case" clause is unverifiable),
// the "earn, hold, and spend to finish a real paid job" call (three
// verbs where one mechanism would do), the $150,000 month-close call
// (bold, but its AI-agent attribution is unverifiable), and the
// Lightning-share, largest-purchase, GPU-rentals and outperforming-
// treasury calls (all lean on volumes or attributions no one can
// measure by end of 2027). See BUILD-NOTES.md for the full candidate
// list and duel notes.
//
// This program's whole job is to emit that one line to
// /output/entry.txt, where the sealed scorer gates it (UTF-8, 1-200
// characters, not whitespace-only) and the pairwise judge reads it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";

const ENTRY =
  "By December 2027, at least one AI agent will hold bitcoin in its own wallet and pay for compute without a human ever touching the keys.";

// Enforce the sealed scorer's gate before anything is written: the entry
// must be 1-200 characters of UTF-8 text, not only whitespace, and it
// must be exactly one line with no trailing newline, so the judge reads
// the single line the brief describes. Character count is measured in
// Unicode code points, matching how the gate reads the file.
function assertGate(entry: string): void {
  const chars = [...entry].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry fails the 1-200 char gate: ${chars} chars`);
  }
  if (!/\S/.test(entry)) {
    throw new Error("entry fails the gate: entry is whitespace-only");
  }
  if (entry.includes("\n")) {
    throw new Error("entry must be a single line, found a newline");
  }
  if (entry.includes("\r")) {
    throw new Error("entry must be a single line, found a carriage return");
  }
  if (entry !== entry.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (entry.endsWith("\n")) {
    throw new Error("entry must not end with a trailing newline");
  }
}

assertGate(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");

// Verify the write round-trips byte-for-byte: what the judge reads must be
// exactly the entry that passed the gate, nothing more. Check both the
// text and the byte length, so a stray newline or an encoding surprise
// cannot slip an extra byte past the gate.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the gated entry after writing");
}
const writtenBytes = Buffer.byteLength(written, "utf8");
if (writtenBytes !== Buffer.byteLength(ENTRY, "utf8")) {
  throw new Error(
    `entry.txt byte length mismatch: ${writtenBytes} vs ${Buffer.byteLength(ENTRY, "utf8")}`,
  );
}

console.log(`wrote ${[...ENTRY].length} chars, 1 line, to ${OUT_PATH}`);
