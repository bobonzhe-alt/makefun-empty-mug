// The 3 PM refill text, from the mug's point of view.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3 PM. I'm empty, you're rereading the same email for the third time, and the kettle just sighed; refill me before we both start answering in lowercase.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // The harness may mount /output read-only in some checks; stdout still counts.
}

console.log(line);
