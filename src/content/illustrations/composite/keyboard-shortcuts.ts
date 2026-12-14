import { createIllustrationComposite3Circle } from "@/framework";

import {
  codeBracesIllustrationStatic,
  flashDynamicColorIllustrationStatic,
  keyboardIllustrationStatic,
} from "../static";

export const keyboardShortcutsIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "keyboard-shortcuts",
    illustrations: [
      keyboardIllustrationStatic,
      flashDynamicColorIllustrationStatic,
      codeBracesIllustrationStatic,
    ],
    primaryColor: keyboardIllustrationStatic.meta.primaryColor,
  });
