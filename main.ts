import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Donut Duel: 1 kg High-Protein Flour Donuts

Ingredients: 1000 g high-protein flour, 10 g instant yeast, 120 g sugar, 2 large eggs (~100 g), 520 g warm milk, 80 g soft butter, 15 g salt.

1. Mix flour, yeast, sugar and salt. Add eggs and milk; knead 10-12 min until smooth. Knead in butter, then rest 10 min to relax the gluten.
2. Bulk proof 60-90 min at 26-28 C until doubled. Roll 1 cm thick, cut rings, proof 30-45 min until puffy; a poked dent springs back slowly.
3. Fry in oil at 175-180 C, 60-90 s per side, until golden. Drain on a wire rack.

Toppings: (1) Vanilla glaze: whisk 150 g icing sugar, 3 tbsp milk and 1 tsp vanilla; dip warm donuts. (2) Cinnamon sugar: toss hot donuts in 100 g sugar with 2 tsp cinnamon.

Tips: (1) Keep oil at 175-180 C and fry a few at a time, so donuts crisp, not greasy. (2) Proof until doubled and the dent test passes; never over-proof, or donuts collapse. (3) Cool on a rack, not on paper, so steam escapes and donuts stay soft.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
