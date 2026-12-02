import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Sorry I'm late — my morning coffee filed a restraining order against me.";
const OUT = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, { encoding: "utf8" });
