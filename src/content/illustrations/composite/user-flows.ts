import { createIllustrationComposite3Circle } from "@/framework";

import {
  girlIsoColorIllustrationStatic,
  pencilFrontColorIllustrationStatic,
  routeIllustrationStatic,
} from "../static";

export const userFlowsIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "user-flows",
    illustrations: [
      girlIsoColorIllustrationStatic,
      routeIllustrationStatic,
      pencilFrontColorIllustrationStatic,
    ],
    primaryColor: pencilFrontColorIllustrationStatic.meta.primaryColor,
  });
