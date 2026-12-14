import { createIllustrationComposite3Circle } from "@/framework";

import {
  bulbDynamicColorIllustrationStatic,
  curveIllustrationStatic,
  pencilFrontColorIllustrationStatic,
} from "../static";

export const studyingCalculusIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "studying-calculus",
    illustrations: [
      curveIllustrationStatic,
      bulbDynamicColorIllustrationStatic,
      pencilFrontColorIllustrationStatic,
    ],
    primaryColor: curveIllustrationStatic.meta.primaryColor,
  });
