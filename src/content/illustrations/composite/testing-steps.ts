import { createIllustrationComposite3Circle } from "@/framework";

import {
  fileTextIsoColorIllustrationStatic,
  labDynamicColorIllustrationStatic,
  routeIllustrationStatic,
} from "../static";

export const testingStepsIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "testing-steps",
    illustrations: [
      routeIllustrationStatic,
      labDynamicColorIllustrationStatic,
      fileTextIsoColorIllustrationStatic,
    ],
    primaryColor: fileTextIsoColorIllustrationStatic.meta.primaryColor,
  });
