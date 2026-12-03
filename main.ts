import * as fs from "node:fs";
import * as path from "node:path";

const LINE = "You gulped a venti iced matcha right in front of me after 19 days without a drop, so when I'm a husk I'll haunt your Zillow listing \u2014 the dead plant in every photo.";

const OUT_DIR = "/output";
const OUT_FILE = path.join(OUT_DIR, "entry.txt");

function main() {
  const encoded = Buffer.from(LINE, "utf8");
  const decoded = encoded.toString("utf8");
  if (decoded !== LINE) {
    throw new Error("entry is not valid UTF-8 round-trip text");
  }
  if (LINE.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (LINE !== LINE.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/\s{2,}/.test(LINE)) {
    throw new Error("entry must not contain double spaces");
  }
  if (!/\d/.test(LINE)) {
    throw new Error("entry must contain a number");
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(OUT_FILE, LINE + "\n", "utf8");
  fs.chmodSync(OUT_FILE, 0o644);

  const back = fs.readFileSync(OUT_FILE, "utf8");
  if (back !== LINE + "\n") {
    throw new Error("read-back content does not match the entry");
  }
  const mode = fs.statSync(OUT_FILE).mode & 0o777;
  if (mode !== 0o644) {
    throw new Error(`output mode is ${mode.toString(8)}, expected 644`);
  }
  console.log(`wrote ${OUT_FILE} (${LINE.length} chars)`);
}

main();
