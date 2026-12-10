import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Brown-Butter Brioche Donuts with Burnt-Honey Glaze

Dough (12): 500 g bread flour, 7 g instant yeast, 60 g caster sugar, 10 g fine salt, 2 eggs, 240 ml whole milk, 60 g brown butter, 1 tsp vanilla, 1 L oil for frying.

Glaze: 120 g icing sugar, 3 tbsp honey, 1 tbsp hot water, 1/2 tsp flaky salt, 40 g toasted hazelnuts, chopped.

1. Brown butter over medium heat until amber, 4 minutes; cool 10 minutes.
2. Whisk flour, yeast, sugar, salt. Beat in eggs, milk, vanilla and butter; knead 8 minutes until smooth.
3. Cover, rise 1 hour until doubled. Roll 1.5 cm thick, cut 12 rings with an 8 cm cutter, rest 30 minutes until puffy.
4. Heat oil to 175°C. Fry 3 at a time, 60-75 seconds a side, until deep golden; drain 5 minutes.
5. Warm honey until dark and toffee-scented, 2 minutes; whisk into icing sugar with hot water until glossy.
6. Dip warm donuts, scatter hazelnuts and salt, and eat within 2 hours, glaze still tacky, crumb still soft.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
