import { createIllustrationComposite3Circle } from "@/framework";

import {
  computerDynamicColorIllustrationStatic,
  pencilFrontColorIllustrationStatic,
  reactColorIllustrationStatic,
} from "../static";

export const diagrammingReactIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "diagramming-react",
    illustrations: [
      reactColorIllustrationStatic,
      pencilFrontColorIllustrationStatic,
      computerDynamicColorIllustrationStatic,
    ],
    primaryColor: reactColorIllustrationStatic.meta.primaryColor,
  });
