const fs = require("fs");
const path = require("path");

const outDir = "/output";
const line = "My grandma's dog ate the USB stick, and the vet says it's coming out Tuesday.";

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

fs.writeFileSync(path.join(outDir, "entry.txt"), line, { encoding: "utf8" });