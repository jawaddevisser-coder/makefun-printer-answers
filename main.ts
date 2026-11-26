import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "After years of blinking red at 2 a.m., the printer finally spoke: 'I was never out of paper. I just wanted someone to notice me.'";

// Self-check: the sealed gate wants 1-240 chars, one line, not only whitespace.
if (LINE.length === 0 || LINE.length > 240 || LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error(`line must be 1-240 chars, single line (got ${LINE.length})`);
}

// Thematic guard: the printer's confession must name the printer and its
// favourite lie — the paper jam that never was.
if (!LINE.includes("printer") || !LINE.includes("paper")) {
  throw new Error("confession must name the printer and the paper lie");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
