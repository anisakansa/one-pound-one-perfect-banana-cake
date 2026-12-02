import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `One Pound, One Perfect Banana Cake

Butter a 9-inch loaf pan and heat the oven to 175°C (350°F). Cream 1 lb butter (454 g) with 1 lb sugar (454 g) until pale and fluffy, about 3 minutes. Beat in 1 lb eggs (454 g, about 9 large eggs), then fold in 1 lb very ripe bananas (454 g, 3-4 large, mashed), 1 lb flour (454 g) and 1 tsp baking soda. Pour into the pan and bake 60-70 minutes, until a skewer comes out clean and the top springs back. Cool 15 minutes: the crumb is golden, buttery and deeply banana-scented.

Variations: (1) Chocolate swirl - fold in 100 g dark chocolate chunks. (2) Toasted walnut crunch - add 100 g chopped walnuts and a brown-sugar crumble top.

Tips: (1) Use bananas black-speckled and soft for a moist crumb - underripe fruit dries the cake. (2) Do not overmix after adding flour; stop when streaks vanish so it rises evenly. (3) Mash bananas with a fork, not a blender, to keep the banana flavour bold and the crumb tender.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
