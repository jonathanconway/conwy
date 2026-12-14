import { createIllustrationComposite3Circle } from "@/framework";

import {
  cubeDynamicClayIllustrationStatic,
  reactColorIllustrationStatic,
  road2LaneIllustrationStatic,
} from "../static";

export const parallelLoadingReactIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "parallel-loading-react",
    illustrations: [
      road2LaneIllustrationStatic,
      reactColorIllustrationStatic,
      cubeDynamicClayIllustrationStatic,
    ],
    primaryColor: road2LaneIllustrationStatic.meta.primaryColor,
  });
