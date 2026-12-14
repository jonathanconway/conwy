import { createIllustrationComposite3Circle } from "@/framework";

import {
  magicHatWandIllustrationStatic,
  terminalIllustrationStatic,
} from "../static";

export const ephemeralWindowsIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "ephemeral-windows",
    illustrations: [
      terminalIllustrationStatic,
      terminalIllustrationStatic,
      magicHatWandIllustrationStatic,
    ],
    primaryColor: magicHatWandIllustrationStatic.meta.primaryColor,
  });
