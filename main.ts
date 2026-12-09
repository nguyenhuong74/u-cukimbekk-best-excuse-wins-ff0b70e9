// Best Excuse Wins — writes one short excuse line to /output/entry.txt
// The line is a single sentence: specific, unexpected, and sayable out loud.

const fs = require("node:fs");

const excuse =
  "I missed the deadline because my cat knocked my laptop off the desk and the screen now only shows my own reflection.";

// Write the excuse to the absolute output path required by the bounty.
// Create /output first if it does not exist yet. No trailing newline is
// added, so the file holds exactly the excuse line and nothing else.
const outputDir = "/output";
const outputPath = outputDir + "/entry.txt";

if (excuse.length < 1 || excuse.length > 140) {
  throw new Error("Excuse must be 1-140 characters, got " + excuse.length);
}

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, excuse, "utf8");

console.log("Wrote " + excuse.length + " characters to " + outputPath);
