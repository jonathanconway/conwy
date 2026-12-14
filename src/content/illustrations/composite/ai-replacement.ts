import { createIllustrationComposite3Circle } from "@/framework";

import {
  chartDynamicColorIllustrationStatic,
  girlIsoColorIllustrationStatic,
  robotColorIllustrationStatic,
} from "../static";

export const aiReplacementIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "ai-replacement",
    illustrations: [
      robotColorIllustrationStatic,
      girlIsoColorIllustrationStatic,
      chartDynamicColorIllustrationStatic,
    ],
    primaryColor: chartDynamicColorIllustrationStatic.meta.primaryColor,
  });
