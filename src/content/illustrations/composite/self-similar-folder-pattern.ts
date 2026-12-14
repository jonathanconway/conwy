import { createIllustrationComposite3Circle } from "@/framework";

import {
  cubeDynamicColorIllustrationStatic,
  fileTextDynamicColorIllustrationStatic,
  folderDynamicColorIllustrationStatic,
} from "../static";

export const selfSimilarFolderPatternIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "self-similar-folder-pattern",
    illustrations: [
      folderDynamicColorIllustrationStatic,
      fileTextDynamicColorIllustrationStatic,
      cubeDynamicColorIllustrationStatic,
    ],
    primaryColor: cubeDynamicColorIllustrationStatic.meta.primaryColor,
  });
