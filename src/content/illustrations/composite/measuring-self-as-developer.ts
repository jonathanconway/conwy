import { createIllustrationComposite3Circle } from "@/framework";

import {
  girlIsoColorIllustrationStatic,
  tapeMeterIllustrationStatic,
  targetDynamicColorIllustrationStatic,
} from "../static";

export const measuringSelfAsDeveloperIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "measuring-self-as-developer",
    illustrations: [
      tapeMeterIllustrationStatic,
      girlIsoColorIllustrationStatic,
      targetDynamicColorIllustrationStatic,
    ],
    primaryColor: tapeMeterIllustrationStatic.meta.primaryColor,
  });
