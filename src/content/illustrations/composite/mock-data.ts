import { createIllustrationComposite3Circle } from "@/framework";

import {
  circlesStackedDynamicGradientIllustrationStatic,
  labDynamicColorIllustrationStatic,
  sphereDynamicColorIllustrationStatic,
} from "../static";

export const mockDataIllustrationComposite = createIllustrationComposite3Circle(
  {
    slug: "mock-data",
    illustrations: [
      circlesStackedDynamicGradientIllustrationStatic,
      labDynamicColorIllustrationStatic,
      sphereDynamicColorIllustrationStatic,
    ],
    primaryColor: sphereDynamicColorIllustrationStatic.meta.primaryColor,
  },
);
