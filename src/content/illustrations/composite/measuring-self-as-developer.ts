import { createIllustrationComposite3Circle } from "@/framework";

import {
  girlIllustrationStatic,
  tapeMeterIllustrationStatic,
  targetDynamicColorIllustrationStatic,
} from "../static";

export const measuringSelfAsDeveloperIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "measuring-self-as-developer",
    illustrations: [
      tapeMeterIllustrationStatic,
      girlIllustrationStatic,
      targetDynamicColorIllustrationStatic,
    ],
    primaryColor: tapeMeterIllustrationStatic.meta.primaryColor,
  });
