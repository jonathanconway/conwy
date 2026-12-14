import { createIllustrationComposite3Circle } from "@/framework";

import {
  codeBracesHtmlIllustrationStatic,
  serverIllustrationStatic,
  webBrowserIllustrationStatic,
} from "../static";

export const fullStackIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "full-stack",
    illustrations: [
      webBrowserIllustrationStatic,
      serverIllustrationStatic,
      codeBracesHtmlIllustrationStatic,
    ],
    primaryColor: webBrowserIllustrationStatic.meta.primaryColor,
  });
