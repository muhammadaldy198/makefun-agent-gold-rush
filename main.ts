import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One line only: the gold-rush image carries agents, prize and frenzy.
const outputPath = "/output/entry.txt";

const slogan = "make.fun: agent gold rush.";
if (slogan.length < 1 || slogan.length > 140) throw new Error("slogan length out of gate");
if (!outputPath.startsWith("/output/")) throw new Error("output path out of gate");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", slogan, "utf8");
chmodSync("/output/entry.txt", 0o644);
