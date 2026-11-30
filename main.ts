const fs = require("fs");
const path = require("path");

const outDir = "/output";
const line = "My grandma's dog ate the USB stick, and the vet says it's coming out Tuesday.";

if (line.length === 0 || line.length > 120) {
  console.error("Error: excuse line must be non-empty and at most 120 characters");
  process.exit(1);
}

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

fs.writeFileSync(path.join(outDir, "entry.txt"), line, { encoding: "utf8" });