import { createIllustrationComposite3Circle } from "@/framework";

import {
  mapIllustrationStatic,
  pencilFrontColorIllustrationStatic,
  terminalIllustrationStatic,
} from "../static";

export const systemsBlueprintIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "systems-blueprint",
    illustrations: [
      mapIllustrationStatic,
      pencilFrontColorIllustrationStatic,
      terminalIllustrationStatic,
    ],
    primaryColor: mapIllustrationStatic.meta.primaryColor,
  });
