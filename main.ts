// Deterministic invitation promoting Indonesia to the world.
// No network, randomness, clock, or input is used; the line never changes.
// The program only creates /output and writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Indonesia is 17,000 islands where you can breakfast on rendang, hear gamelan in a royal palace by noon, watch sunrise set Bromo's volcanoes gold, and snorkel Raja Ampat's coral gardens before dinner — one country, a lifetime of firsts.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
