import { createIllustrationComposite3Circle } from "@/framework";

import {
  chatBubbleDynamicGradientIllustrationStatic,
  codeBracesIllustrationStatic,
  zoomDynamicColorIllustrationStatic,
} from "../static";

export const codeReviewsIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "code-reviews",
    illustrations: [
      codeBracesIllustrationStatic,
      zoomDynamicColorIllustrationStatic,
      chatBubbleDynamicGradientIllustrationStatic,
    ],
    primaryColor: codeBracesIllustrationStatic.meta.primaryColor,
  });
