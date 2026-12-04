// Planet Earth v2.0 Patch Notes — entry program (program/v1, Node 22, stdlib only).
//
// The entry is a single patch-note line, chosen by drafting a bank of
// candidates and scoring each against the judge's five criteria in order
// (genuine patch note; specific surprise; sharp idea recasting a true,
// mildly annoying fact as a software change; straight engineer's face;
// one tight line). The winner: the printer line below — cyan ink running
// out blocking black-and-white printing is a real, specific absurdity,
// and "this is by design" delivers the turn in deadpan changelog voice.
//
// The program is a deterministic copier: it writes the chosen line to
// /output/entry.txt byte-identically on every run (no clock, no random,
// no network, no input). No trailing newline: the gate counts characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revision: the period split made the line read as two sentences, which
// softens the turn and spends words on a second setup. The em-dash form
// keeps it one flowing clause, so "this is by design" lands as the punch
// of the same sentence — tighter, and more like a single changelog entry.
const LINE =
  "Fixed: the printer is out of cyan, so black-and-white printing is also unavailable — this is by design.";

if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-180`);
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error("entry line must be a single non-blank line");
}

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
