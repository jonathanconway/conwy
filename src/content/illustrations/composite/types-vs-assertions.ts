import { createIllustrationComposite3Circle } from "@/framework";

import {
  codeBracesIllustrationStatic,
  tickDynamicColorIllustrationStatic,
  typescriptIllustrationStatic,
} from "../static";

export const typesVsAssertionsIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "types-vs-assertions",
    illustrations: [
      typescriptIllustrationStatic,
      codeBracesIllustrationStatic,
      tickDynamicColorIllustrationStatic,
    ],
    primaryColor: codeBracesIllustrationStatic.meta.primaryColor,
  });
