import { createIllustrationComposite3Circle } from "@/framework";

import {
  codeHtmlColorIllustrationStatic,
  cubeDynamicClayIllustrationStatic,
  mdIllustrationStatic,
} from "../static";

export const subformatsIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "subformats",
    illustrations: [
      mdIllustrationStatic,
      codeHtmlColorIllustrationStatic,
      cubeDynamicClayIllustrationStatic,
    ],
    primaryColor: mdIllustrationStatic.meta.primaryColor,
  });
