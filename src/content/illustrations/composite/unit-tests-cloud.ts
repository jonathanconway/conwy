import { createIllustrationComposite3Circle } from "@/framework";

import {
  cloudIllustrationStatic,
  labDynamicColorIllustrationStatic,
  terminalIllustrationStatic,
} from "../static";

export const unitTestsCloudIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "unit-tests-cloud",
    illustrations: [
      labDynamicColorIllustrationStatic,
      terminalIllustrationStatic,
      cloudIllustrationStatic,
    ],
    primaryColor: labDynamicColorIllustrationStatic.meta.primaryColor,
  });
