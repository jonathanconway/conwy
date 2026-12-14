import { createIllustrationComposite3Circle } from "@/framework";

import {
  chatBubbleDynamicGradientIllustrationStatic,
  fileTextDynamicColorIllustrationStatic,
  pullRequestIllustrationStatic,
} from "../static";

export const betterPullRequestsIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "better-pull-requests",
    illustrations: [
      pullRequestIllustrationStatic,
      chatBubbleDynamicGradientIllustrationStatic,
      fileTextDynamicColorIllustrationStatic,
    ],
    primaryColor: pullRequestIllustrationStatic.meta.primaryColor,
  });
