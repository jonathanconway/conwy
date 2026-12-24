import { createIllustrationComposite3Circle } from "@/framework";

import {
  girlIllustrationStatic,
  keyIllustrationStatic,
  padlockIllustrationStatic,
} from "../static";

export const personalSecurityIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "personal-security",
    illustrations: [
      girlIllustrationStatic,
      keyIllustrationStatic,
      padlockIllustrationStatic,
    ],
    primaryColor: padlockIllustrationStatic.meta.primaryColor,
  });
