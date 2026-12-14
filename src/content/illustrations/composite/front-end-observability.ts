import { createIllustrationComposite3Circle } from "@/framework";

import {
  codeHtmlColorIllustrationStatic,
  webBrowserIllustrationStatic,
  zoomDynamicColorIllustrationStatic,
} from "../static";

export const frontEndObservabilityIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "front-end-observability",
    illustrations: [
      webBrowserIllustrationStatic,
      codeHtmlColorIllustrationStatic,
      zoomDynamicColorIllustrationStatic,
    ],
    primaryColor: codeHtmlColorIllustrationStatic.meta.primaryColor,
  });
