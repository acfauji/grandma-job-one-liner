// Entry for make.fun's "Explain Your Job to Grandma in One Line": write one
// sentence (at most 25 words) that explains a modern job to a grandma, with a
// laugh in it. The grader runs this with Node 22 and reads /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I tell a very obedient but very literal-minded computer exactly what to do, then apologize when it does exactly what I said.";

if (LINE.split(/\s+/).length > 25) {
  throw new Error("the line is over the 25-word limit");
}

mkdirSync("/output", { recursive: true });
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error("the gate takes 1 to 200 characters");
}
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
