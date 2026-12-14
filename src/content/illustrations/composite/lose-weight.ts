import { createIllustrationComposite3Circle } from "@/framework";

import {
  appleFruitIllustrationStatic,
  gymDynamicPremiumIllustrationStatic,
  roadIllustrationStatic,
} from "../static";

export const loseWeightIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "lose-weight",
    illustrations: [
      appleFruitIllustrationStatic,
      gymDynamicPremiumIllustrationStatic,
      roadIllustrationStatic,
    ],
    primaryColor: roadIllustrationStatic.meta.primaryColor,
  });
