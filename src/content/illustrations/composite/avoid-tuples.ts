import { createIllustrationComposite3Circle } from "@/framework";

import {
  codeBracesIllustrationStatic,
  cubeDynamicClayIllustrationStatic,
} from "../static";

export const avoidTuplesIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "avoid-tuples",
    illustrations: [
      cubeDynamicClayIllustrationStatic,
      cubeDynamicClayIllustrationStatic,
      codeBracesIllustrationStatic,
    ],
    primaryColor: cubeDynamicClayIllustrationStatic.meta.primaryColor,
  });
