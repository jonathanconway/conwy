import { createIllustrationComposite3Circle } from "@/framework";

import {
  computerDynamicColorIllustrationStatic,
  labDynamicColorIllustrationStatic,
  mouseColorIllustrationStatic,
} from "../static";

export const manualTestingIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "manual-testing",
    illustrations: [
      mouseColorIllustrationStatic,
      computerDynamicColorIllustrationStatic,
      labDynamicColorIllustrationStatic,
    ],
    primaryColor: labDynamicColorIllustrationStatic.meta.primaryColor,
  });
