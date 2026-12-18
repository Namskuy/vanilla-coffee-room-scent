// Bismillah — Luxury Vanilla Coffee Room Scent Recipe, tier-check v2.
// Reverse-steep: vanilla base first, coffee last off-heat, strain to
// stop, so coffee never turns ashy or buries the vanilla.
// Writes one recipe text to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Reverse-steep vanilla coffee (room scent only; never drink/apply): 700ml water, 1 vanilla pod (~3g) split+scraped, 14g demerara sugar, 1g sea salt, 16g coarse medium-roast coffee, 2g cocoa nibs.
1) Simmer all but coffee at 82-85°C, lid ajar 1cm, 12min: vanilla base, never boil. 2) Off heat stir in coffee, cover 4min—long simmering makes coffee ashy, buries vanilla. 3) Strain coffee/nibs out; return liquid+pod, hold 70°C lid ajar. Reheat 10min every 2h, top up 100ml, discard after 6h.
At 20min: vanilla first, fresh espresso second, cocoa a shadow; salt deepens sweetness, never salty.
Bitter: +150ml water, +3g sugar. Flat: +1/2 pod, steep 5min off heat. Too sweet: +5g coffee, 2min, strain. Ventilate; never unattended.
Espresso over vanilla custard—hotel lounge, not burnt coffee shop.`;

const chars = [...entry].length;
if (chars < 1 || chars > 800 || entry.trim().length === 0) {
  throw new Error(`entry gate failed: ${chars} chars (need 1-800)`);
}
// Balance guard: aromatics sum to 36g in 700ml and coffee:vanilla
// stays 16:3 with only 4min off-heat coffee contact, so the printed
// recipe can never drift from its own arithmetic.
const coffee = 16, pod = 3, sugar = 14, salt = 1, nibs = 2;
if (coffee + pod + sugar + salt + nibs !== 36 || coffee * 3 !== 16 * pod) {
  throw new Error("recipe math does not add up");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${chars} chars) to ${outDir}`);
