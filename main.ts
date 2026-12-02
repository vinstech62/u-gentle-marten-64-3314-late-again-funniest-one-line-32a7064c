import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Sorry I'm late — my morning coffee filed a restraining order against me.";
const OUT = "/output/entry.txt";

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync(OUT, LINE, { encoding: "utf8", mode: 0o644 });
