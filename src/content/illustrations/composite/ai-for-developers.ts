import { createIllustrationComposite3Circle } from "@/framework";

import {
  codeBracesIllustrationStatic,
  girlIsoColorIllustrationStatic,
  robotColorIllustrationStatic,
} from "../static";

export const aiForDevelopersIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "ai-for-developers",
    illustrations: [
      robotColorIllustrationStatic,
      codeBracesIllustrationStatic,
      girlIsoColorIllustrationStatic,
    ],
    primaryColor: robotColorIllustrationStatic.meta.primaryColor,
  });
