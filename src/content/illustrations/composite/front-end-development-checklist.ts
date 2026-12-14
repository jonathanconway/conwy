import { createIllustrationComposite3Circle } from "@/framework";

import {
  chatBubbleDynamicGradientIllustrationStatic,
  codeHtmlColorIllustrationStatic,
  tickDynamicColorIllustrationStatic,
} from "../static";

export const frontEndDevelopmentChecklistIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "front-end-development-checklist",
    illustrations: [
      tickDynamicColorIllustrationStatic,
      chatBubbleDynamicGradientIllustrationStatic,
      codeHtmlColorIllustrationStatic,
    ],
    primaryColor: tickDynamicColorIllustrationStatic.meta.primaryColor,
  });
