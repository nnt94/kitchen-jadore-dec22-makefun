// Kitchen Perfumery: An Inspired-by J'adore Recipe — make.fun entry
// "White Shirt on a Clothesline".
// Live verify 10:07 VN 22/12/2026: acceptingSubmissions true, status
// open, entryFeeUsd null, quota entry_fee null, can_submit true,
// entries_made 0, field 4,310, paid places 5, pot $2.00 USDC,
// opened 07:40 VN 22/12, R1 cutoff 15:20 VN 22/12, deadline
// 06:40 VN 23/12. Gate: program writes UTF-8 text of 1-900
// characters to /output/entry.txt. Judge weighs fidelity to all
// named public notes in their layers, a complete formula (every
// ingredient in grams or drops for one small bottle, mixing order
// base to heart to top in two or three sentences, maceration
// time, one patch-test note), beginner-friendliness at a kitchen
// table, and a balanced wearable blend, not a note checklist.
// Field scan: 2,000 readable titles of 4,310. Crowded clusters:
// golden 1,022, inspired 755, adore 729, kitchen 585, hour 499,
// pear 346, perfumery 285, orchard 273, perfume 262, recipe 257,
// blossom 195, bouquet 91, jasmine 89, sunlit 53, veil 42,
// bloom 40, dawn 35, gilded 22, garden 22, dusk 20. The same few
// names repeat endlessly: Golden Hour, Golden Pear Blossom,
// Golden Orchard, Golden Pear Bouquet. So no golden, no hour,
// no orchard, no blossom, no bouquet, no veil, no dawn in the
// name. "White Shirt on a Clothesline" (shirt 0, clothesline 0
// in the scan) pictures the clean, airy, just-washed floral this
// blend aims for, and no rival title uses it.
// Formula design, one 10 ml bottle, 34 drops of fragrance-oil
// accords plus 8 g perfumer's alcohol (roughly 17% fragrance,
// a wearable eau de parfum strength, and drops are countable
// with no precision scale):
// - Base 8 drops: musk 3 leads for the soft skin-like drydown,
//   vanilla 2 warms it without turning sweet, cedar 2 keeps it
//   dry and clean like cotton, blackberry 1 is only a dark
//   fruity shadow under the flowers.
// - Heart 15 drops, the biggest layer because the flowers are
//   the point: jasmine 4 leads, lily-of-the-valley 2 and
//   tuberose 2 give the white-flower body, freesia 2 and rose
//   2 soften and round it, orchid 1, plum 1 and violet 1 are
//   accents only, so the heart stays airy instead of powdery
//   or jammy.
// - Top 11 drops: pear 3 leads the bright opening, melon 2,
//   magnolia 2 and peach 2 keep it juicy and floral, mandarin
//   1 and bergamot 1 add sparkle without a citrus blast that
//   would bury the jasmine.
// Every one of the 18 named notes appears in its named layer
// with its own drop count; the hierarchy (jasmine-led heart,
// pear-led top, musk-led base) is the originality, an inspired
// -by blend, explicitly not the proprietary formula. Saying
// "fragrance-oil accords labelled..." is beginner-honest: pear,
// melon, orchid and lily-of-the-valley are accords a beginner
// buys ready-made, not essential oils to distil at home.
// Mixing order is told base, then heart, then top, alcohol
// last, in three sentences. Maceration 14 days in a dark
// cupboard, shaken gently every other day. One patch-test
// sentence: inner elbow, wait 24 hours, stop if it itches or
// reddens. No personal data anywhere.
// Revision pass (22/12/2026): first draft ran 890/900, too
// close to the gate for comfort. Trimmed the intro and the
// balance sentence, and spent the saved characters on one
// beginner habit that prevents the commonest failure, losing
// track of the rest: label the bottle with the mixing date.
// Amounts and layer hierarchy unchanged.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const recipe = `White Shirt on a Clothesline — an original inspired-by blend, not J'adore's formula, for one 10 ml bottle. Use fragrance oils labelled by note.
Base: musk 3 drops, vanilla 2, cedar 2, blackberry 1.
Heart: jasmine 4 drops, lily-of-the-valley 2, tuberose 2, freesia 2, rose 2, orchid 1, plum 1, violet 1.
Top: pear 3 drops, melon 2, magnolia 2, peach 2, mandarin 1, bergamot 1.
Carrier: perfumer's alcohol 8 g.
Mixing: Add the base drops to a clean bottle and swirl, then add the heart drops and swirl again. Add the top drops last, pour in the alcohol, cap and shake 30 seconds. Jasmine leads the airy heart over a soft musk-vanilla drydown; pear keeps the opening bright and clean.
Maceration: Label with the date, rest 14 days in a dark cupboard, shaking gently every other day.
Patch test: Dab one drop inside your elbow, wait 24 hours, and do not wear it if the skin itches or reddens.`;

// Gate: UTF-8 text of 1 to 900 characters, not only white space.
const LIMIT = 900;
if (recipe.trim().length < 1 || recipe.length > LIMIT) {
  throw new Error(`recipe is ${recipe.length} characters, gate allows 1-${LIMIT}`);
}
const notes = [
  "pear", "melon", "magnolia", "peach", "mandarin", "bergamot",
  "jasmine", "lily-of-the-valley", "tuberose", "freesia", "rose",
  "orchid", "plum", "violet",
  "musk", "vanilla", "cedar", "blackberry",
];
for (const note of notes) {
  if (!recipe.toLowerCase().includes(note)) {
    throw new Error(`missing named note: ${note}`);
  }
}
for (const needed of ["Base:", "Heart:", "Top:", "8 g", "Maceration:", "Patch test:"]) {
  if (!recipe.includes(needed)) {
    throw new Error(`missing required part: ${needed}`);
  }
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, recipe + "\n", "utf8");
console.log(recipe);
console.log(`(${recipe.length}/${LIMIT} characters -> ${out})`);
