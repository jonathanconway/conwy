import { createIllustrationComposite3Circle } from "@/framework";

import {
  documentIllustrationStatic,
  mouseColorIllustrationStatic,
  paintBrushIsoColor,
} from "../static";

export const designerlyCvIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "designerly-cv",
    illustrations: [
      documentIllustrationStatic,
      paintBrushIsoColor,
      mouseColorIllustrationStatic,
    ],
    primaryColor: documentIllustrationStatic.meta.primaryColor,
  });
