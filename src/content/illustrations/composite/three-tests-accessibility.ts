import { createIllustrationComposite3Circle } from "@/framework";

import {
  earIllustrationStatic,
  handIllustrationStatic,
  labDynamicColorIllustrationStatic,
} from "../static";

export const threeTestsAccessibilityIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "three-tests-accessibility",
    illustrations: [
      handIllustrationStatic,
      earIllustrationStatic,
      labDynamicColorIllustrationStatic,
    ],
    primaryColor: earIllustrationStatic.meta.primaryColor,
  });
