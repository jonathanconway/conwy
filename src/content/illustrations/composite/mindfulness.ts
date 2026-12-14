import { createIllustrationComposite3Circle } from "@/framework";

import {
  crossLeggedIllustrationStatic,
  sunDynamicColorIllustrationStatic,
  treesIllustrationStatic,
} from "../static";

export const mindfulnessIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "mindfulness",
    illustrations: [
      treesIllustrationStatic,
      sunDynamicColorIllustrationStatic,
      crossLeggedIllustrationStatic,
    ],
    primaryColor: treesIllustrationStatic.meta.primaryColor,
  });
