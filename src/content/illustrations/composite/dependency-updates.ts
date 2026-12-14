import { createIllustrationComposite3Circle } from "@/framework";

import {
  cubeDynamicColorIllustrationStatic,
  packageIllustrationStatic,
  sheildDynamicColorIllustrationStatic,
} from "../static";

export const dependencyUpdatesIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "dependency-updates",
    illustrations: [
      packageIllustrationStatic,
      cubeDynamicColorIllustrationStatic,
      sheildDynamicColorIllustrationStatic,
    ],
    primaryColor: packageIllustrationStatic.meta.primaryColor,
  });
