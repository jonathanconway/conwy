import { createIllustrationComposite3Circle } from "@/framework";

import {
  chartDynamicColorIllustrationStatic,
  girlIllustrationStatic,
  robotColorIllustrationStatic,
} from "../static";

export const aiReplacementIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "ai-replacement",
    illustrations: [
      robotColorIllustrationStatic,
      girlIllustrationStatic,
      chartDynamicColorIllustrationStatic,
    ],
    primaryColor: chartDynamicColorIllustrationStatic.meta.primaryColor,
  });
