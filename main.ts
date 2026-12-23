import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const recipe = `Kitchen Santal — beginner 100g batch (inspired by Santal 33, not the original)

Weigh with a 0.1g scale into a clean dark glass bottle:
Sandalwood oil 6.0g
Cedarwood oil 3.0g
Ambrox accord 2.5g
Iris accord 2.0g
Leather accord 1.5g
Cardamom oil 1.2g
Papyrus accord 1.0g
Violet accord 0.8g
Perfumer's alcohol 82.0g
Total: 100.0g (18% fragrance)

1. Add the oils and accords first; swirl 1 minute.
2. Pour in the alcohol slowly, cap, and shake gently 30 seconds.
3. Macerate sealed in a cool, dark cupboard for 4 weeks: shake daily in week 1, then twice a week.
4. Cure 1 more week undisturbed, then decant to a spray bottle, leaving any sediment behind.

Safety: patch-test first — dab a little on your inner elbow and wait 24 hours; do not use if red, itchy or sore. Avoid eyes and broken skin. Flammable: keep away from flames and children.
`;

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, recipe, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Grader owns the output directory; a failed chmod must not fail the run.
}
