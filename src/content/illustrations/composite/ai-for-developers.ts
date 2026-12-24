import { createIllustrationComposite3Circle } from "@/framework";

import {
  codeBracesIllustrationStatic,
  girlIllustrationStatic,
  robotColorIllustrationStatic,
} from "../static";

export const aiForDevelopersIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "ai-for-developers",
    illustrations: [
      robotColorIllustrationStatic,
      codeBracesIllustrationStatic,
      girlIllustrationStatic,
    ],
    primaryColor: robotColorIllustrationStatic.meta.primaryColor,
  });
