import { createIllustrationComposite3Circle } from "@/framework";

import {
  labDynamicColorIllustrationStatic,
  snowflakeDynamicColorIllustrationStatic,
  zoomDynamicColorIllustrationStatic,
} from "../static";

export const flakyTestsIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "flaky-tests",
    illustrations: [
      zoomDynamicColorIllustrationStatic,
      snowflakeDynamicColorIllustrationStatic,
      labDynamicColorIllustrationStatic,
    ],
    primaryColor: labDynamicColorIllustrationStatic.meta.primaryColor,
  });
