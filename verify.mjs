import { spawnSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";

const OUT = "/output/entry.txt";

function run() {
  const r = spawnSync("node", ["main.ts"], { encoding: "utf8" });
  if (r.status !== 0) throw new Error("main.ts exited " + r.status + ": " + r.stderr);
  if (!existsSync(OUT)) throw new Error("entry file not created");
  const bytes = readFileSync(OUT);
  const txt = bytes.toString("utf8");
  if (txt.includes("\uFFFD")) throw new Error("not valid UTF-8");
  if (txt.length < 1 || txt.length > 159) throw new Error("length " + txt.length + " out of 1-159");
  if (txt.includes("\n") || txt.includes("\r")) throw new Error("more than one line");
  return { txt, hash: createHash("sha256").update(bytes).digest("hex") };
}

const a = run();
const b = run();
if (a.hash !== b.hash) throw new Error("runs not byte-identical");
console.log("LINE: " + a.txt);
console.log("CHARS: " + a.txt.length);
console.log("SHA256 run1: " + a.hash);
console.log("SHA256 run2: " + b.hash);
console.log("OK: deterministic, valid UTF-8, one line 1-159 chars");
