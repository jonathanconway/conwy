import { createIllustrationComposite3Circle } from "@/framework";

import {
  codeHtmlColorIllustrationStatic,
  computerDynamicColorIllustrationStatic,
  pencilFrontColorIllustrationStatic,
} from "../static";

export const codeSketchesIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "code-sketches",
    illustrations: [
      codeHtmlColorIllustrationStatic,
      pencilFrontColorIllustrationStatic,
      computerDynamicColorIllustrationStatic,
    ],
    primaryColor: pencilFrontColorIllustrationStatic.meta.primaryColor,
  });
