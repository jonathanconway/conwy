import { createIllustrationComposite3Circle } from "@/framework";

import {
  bulbDynamicColorIllustrationStatic,
  pencilFrontColorIllustrationStatic,
  webBrowserIllustrationStatic,
} from "../static";

export const whyWriteIllustrationComposite = createIllustrationComposite3Circle(
  {
    slug: "why-write",
    illustrations: [
      bulbDynamicColorIllustrationStatic,
      pencilFrontColorIllustrationStatic,
      webBrowserIllustrationStatic,
    ],
    primaryColor: pencilFrontColorIllustrationStatic.meta.primaryColor,
  },
);
