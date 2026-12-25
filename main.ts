import { mkdirSync, writeFileSync } from "node:fs";

const line = "3 PM. I'm empty, you're rereading the same email, and the kettle just sighed. Refill me before we both start answering messages in lowercase.";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {}
console.log(line);
