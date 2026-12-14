import { createIllustrationComposite3Circle } from "@/framework";

import {
  cubeDynamicPremiumIllustrationStatic,
  moneyBagDynamicColorIllustrationStatic,
  percentageIllustrationStatic,
} from "../static";

export const etibsIllustrationComposite = createIllustrationComposite3Circle({
  slug: "etibs",
  illustrations: [
    percentageIllustrationStatic,
    moneyBagDynamicColorIllustrationStatic,
    cubeDynamicPremiumIllustrationStatic,
  ],
  primaryColor: percentageIllustrationStatic.meta.primaryColor,
});
