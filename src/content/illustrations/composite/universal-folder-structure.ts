import { createIllustrationComposite3Circle } from "@/framework";

import {
  chartDynamicColorIllustrationStatic,
  folderDynamicColorIllustrationStatic,
} from "../static";
import { flightIllustrationStatic } from "../static/flight";

export const universalFolderStructureIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "universal-folder-structure",
    illustrations: [
      flightIllustrationStatic,
      chartDynamicColorIllustrationStatic,
      folderDynamicColorIllustrationStatic,
    ],
    primaryColor: flightIllustrationStatic.meta.primaryColor,
  });
