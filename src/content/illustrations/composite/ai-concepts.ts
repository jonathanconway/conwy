import { createIllustrationComposite3Circle } from "@/framework";

import {
  bulbDynamicColorIllustrationStatic,
  fileTextDynamicColorIllustrationStatic,
  robotColorIllustrationStatic,
} from "../static";

export const aiConceptsIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "ai-concepts",
    illustrations: [
      robotColorIllustrationStatic,
      bulbDynamicColorIllustrationStatic,
      fileTextDynamicColorIllustrationStatic,
    ],
    primaryColor: bulbDynamicColorIllustrationStatic.meta.primaryColor,
  });
