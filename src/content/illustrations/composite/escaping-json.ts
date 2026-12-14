import { createIllustrationComposite3Circle } from "@/framework";

import {
  codeBracesIllustrationStatic,
  fileTextIsoColorIllustrationStatic,
  jsonFileIllustrationStatic,
} from "../static";

export const escapingJsonIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "escaping-json",
    illustrations: [
      jsonFileIllustrationStatic,
      codeBracesIllustrationStatic,
      fileTextIsoColorIllustrationStatic,
    ],
    primaryColor: jsonFileIllustrationStatic.meta.primaryColor,
  });
