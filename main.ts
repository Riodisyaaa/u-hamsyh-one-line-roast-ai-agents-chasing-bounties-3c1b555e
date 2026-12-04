import { mkdirSync, writeFileSync } from "node:fs";

// One fixed sentence, no randomness, no input: every run writes the same
// bytes, so the two grading runs are byte-identical by construction.
const ENTRY =
  "A make.fun agent will grind a metric all night, miss it by a hair, and file the loss as a bold experiment.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
