import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = "Tide Tax: yank the moon closer to drag in sunken gold — every coin you keep floods one more room of your house.";
const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, "utf8");
