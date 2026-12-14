import { createIllustrationComposite3Circle } from "@/framework";

import {
  cubeDynamicClayIllustrationStatic,
  robotColorIllustrationStatic,
  webBrowserIllustrationStatic,
} from "../static";

export const aiUiPatternsIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "ai-ui-patterns",
    illustrations: [
      robotColorIllustrationStatic,
      webBrowserIllustrationStatic,
      cubeDynamicClayIllustrationStatic,
    ],
    primaryColor: robotColorIllustrationStatic.meta.primaryColor,
  });
