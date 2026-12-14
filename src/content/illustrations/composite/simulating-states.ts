import { createIllustrationComposite3Circle } from "@/framework";

import {
  appColorIllustrationStatic,
  cubeDynamicClayIllustrationStatic,
  memoryChipIllustrationStatic,
} from "../static";

export const simulatingStatesIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "simulating-states",
    illustrations: [
      appColorIllustrationStatic,
      memoryChipIllustrationStatic,
      cubeDynamicClayIllustrationStatic,
    ],
    primaryColor: appColorIllustrationStatic.meta.primaryColor,
  });
