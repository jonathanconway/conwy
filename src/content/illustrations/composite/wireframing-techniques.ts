import { createIllustrationComposite3Circle } from "@/framework";

import {
  cubeDynamicColorIllustrationStatic,
  pencilFrontColorIllustrationStatic,
  sphereDynamicColorIllustrationStatic,
} from "../static";

export const wireframingTechniquesIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "wireframing-techniques",
    illustrations: [
      pencilFrontColorIllustrationStatic,
      cubeDynamicColorIllustrationStatic,
      sphereDynamicColorIllustrationStatic,
    ],
    primaryColor: cubeDynamicColorIllustrationStatic.meta.primaryColor,
  });
