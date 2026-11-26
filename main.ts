import { mkdirSync, writeFileSync } from "node:fs";

// A rejected Olympic sport that sounds like a real broadcast event:
// the 100-metre apology — sprinters must apologise to everyone they
// overtook, sincerely, before the next heat. The absurdity is in the
// sport's own rules, and the twist lands at the end of the line.
const line =
  "The 100-metre apology: sprinters must apologize to everyone they overtook, sincerely, before the next heat.";

// Gate: the bounty only accepts a single line of 1 to 200 characters.
if (line.length < 1 || line.length > 200 || line.trim() !== line) {
  throw new Error(`Line fails the 1-200 character gate: ${line.length} chars`);
}

// Gate: exactly one line — no newline inside.
if (/\n/.test(line)) {
  throw new Error("Line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
console.log(line);
