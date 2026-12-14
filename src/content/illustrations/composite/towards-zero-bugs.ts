import { createIllustrationComposite3Circle } from "@/framework";

import {
  bugIllustrationStatic,
  roadIllustrationStatic,
  tickDynamicColorIllustrationStatic,
} from "../static";

export const towardsZeroBugsIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "towards-zero-bugs",
    illustrations: [
      bugIllustrationStatic,
      tickDynamicColorIllustrationStatic,
      roadIllustrationStatic,
    ],
    primaryColor: bugIllustrationStatic.meta.primaryColor,
  });
