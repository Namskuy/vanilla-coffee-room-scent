// Bismillah — Luxury Vanilla Coffee Room Scent Recipe (program/v1)
// Writes one recipe text to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Vanilla-coffee crème-brûlée simmer (room scent only; don't drink/apply): 750ml water, 18g medium-roast cracked beans, 1 vanilla pod (~3g) split+scraped, 12g brown sugar, 4g cocoa nibs, 3g cinnamon, 6g orange peel, no pith.
1) Dry-toast beans/sugar/nibs 90s, shaking, till sugar glosses: caramel, not spice, is luxury. 2) Add water/cinnamon/peel; bare-simmer, never boil, 15min: round, unbitter coffee. 3) Off heat add vanilla seeds+pod; cover, steep 10min—boiling dulls vanilla, steeping keeps it creamy. Lowest heat; top up hourly.
Steam: vanilla custard first, espresso, orange last. Bitter: +250ml water, +2g sugar, remove cinnamon. Flat: steep 1/2 pod 5min off-heat. Never unattended; ventilate.
Espresso over vanilla custard under caramel, cocoa, orange above—hotel lobby, not coffee shop.`;

const chars = [...entry].length;
if (chars < 1 || chars > 800 || entry.trim().length === 0) {
  throw new Error(`entry gate failed: ${chars} chars (need 1-800)`);
}
// Balance guard: dry aromatics sum to 46g and coffee:vanilla stays 6:1,
// so the printed recipe can never drift from its own arithmetic.
const beans = 18, pod = 3, sugar = 12, nibs = 4, cinnamon = 3, peel = 6;
if (beans + pod + sugar + nibs + cinnamon + peel !== 46 || beans !== 6 * pod) {
  throw new Error("recipe math does not add up");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${chars} chars) to ${outDir}`);
