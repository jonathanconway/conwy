import { createIllustrationComposite3Circle } from "@/framework";

import {
  girlIllustrationStatic,
  pencilFrontColorIllustrationStatic,
  routeIllustrationStatic,
} from "../static";

export const userFlowsIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "user-flows",
    illustrations: [
      girlIllustrationStatic,
      routeIllustrationStatic,
      pencilFrontColorIllustrationStatic,
    ],
    primaryColor: pencilFrontColorIllustrationStatic.meta.primaryColor,
  });
