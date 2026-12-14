import { createIllustrationComposite3Circle } from "@/framework";

import {
  codeHtmlColorIllustrationStatic,
  lambdaIllustrationStatic,
  reactColorIllustrationStatic,
} from "../static";

export const reactGenericHocPatternIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "react-generic-hoc-pattern",
    illustrations: [
      lambdaIllustrationStatic,
      reactColorIllustrationStatic,
      codeHtmlColorIllustrationStatic,
    ],
    primaryColor: reactColorIllustrationStatic.meta.primaryColor,
  });
