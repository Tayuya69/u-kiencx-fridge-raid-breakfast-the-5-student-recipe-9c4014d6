import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Golden Oat & Egg Scramble on Toast

Ingredients (1 serving):
- 2 eggs
- 40 g rolled oats
- 100 g Greek yogurt
- 1 slice bread
- 50 g frozen peas
- 1 tsp butter or oil
- Salt, black pepper and a pinch of paprika

Steps:
1. Beat the eggs with a pinch of salt and pepper.
2. Melt the butter in a pan over medium heat, tip in the oats and peas, and stir for 1 minute until the oats smell toasty.
3. Pour in the eggs and scramble gently for 2 minutes, until just set and creamy.
4. Toast the bread while the eggs cook.
5. Spoon the scramble onto the toast, add a dollop of yogurt and a pinch of paprika.

Protein: about 30 g per serving. Ready in 10 minutes, one pan, one plate.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
