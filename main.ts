import { mkdirSync, writeFileSync } from "node:fs";

// The entry text is a standalone Node.js 22 program (standard library
// only): it reads a JSON array of records from stdin, keeps the first
// record for each id, sorts the survivors by ascending numeric id, and
// writes the resulting JSON array to stdout with every field preserved.
const entry = `// Keep the first record per id, then sort by ascending numeric id.
const inputChunks = [];
for await (const chunk of process.stdin) {
  inputChunks.push(chunk);
}
const records = JSON.parse(Buffer.concat(inputChunks).toString("utf8"));

// One pass: index the first record seen for each id, drop later dupes.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

// Compare ids directly; subtracting two safe integers can overflow.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);
process.stdout.write(JSON.stringify(cleaned));
`;

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  // Local run without a writable /output: write beside the repo instead.
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", entry, "utf8");
}
