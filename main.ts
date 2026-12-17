import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const modulePath = fileURLToPath(import.meta.url);
void modulePath;

const entry = `Vanilla-Coffee Room Scent (simmer pot, room only)
You need: 600 ml water, 2 tbsp whole coffee beans lightly cracked, 1 vanilla pod split lengthwise, 1 cinnamon stick, 3 cardamom pods bruised, 1 tsp cocoa nibs, a 5 cm strip of orange peel, 1 tsp brown sugar, a pinch of salt.
1. Put everything in a small saucepan and bring just to a boil.
2. Drop to the lowest simmer, lid ajar, 25 minutes; top up with hot water if it falls below half.
3. Off the heat, cover fully 10 minutes, then uncover and let the steam drift through the room. Re-simmer once next day with 300 ml fresh water.
Scent: warm vanilla first, then dark roasted coffee softened by cocoa and orange, cinnamon and cardamom quiet underneath — a calm hotel lobby, never cloying.`;

if (!entry.trim() || entry.length > 800) {
  throw new Error("Entry must be non-empty and at most 800 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), entry, { encoding: "utf8" });
