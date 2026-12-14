import { createIllustrationComposite3Circle } from "@/framework";

import {
  computerDynamicColorIllustrationStatic,
  pencilFrontColorIllustrationStatic,
  typescriptIllustrationStatic,
} from "../static";

export const diagrammingTypescriptIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "diagramming-typescript",
    illustrations: [
      typescriptIllustrationStatic,
      pencilFrontColorIllustrationStatic,
      computerDynamicColorIllustrationStatic,
    ],
    primaryColor: typescriptIllustrationStatic.meta.primaryColor,
  });
