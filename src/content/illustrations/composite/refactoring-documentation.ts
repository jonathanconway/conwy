import { createIllustrationComposite3Circle } from "@/framework";

import {
  codeBracesIllustrationStatic,
  cycleIllustrationStatic,
  fileTextIsoColorIllustrationStatic,
} from "../static";

export const refactoringDocumentationIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "refactoring-documentation",
    illustrations: [
      fileTextIsoColorIllustrationStatic,
      codeBracesIllustrationStatic,
      cycleIllustrationStatic,
    ],
    primaryColor: fileTextIsoColorIllustrationStatic.meta.primaryColor,
  });
