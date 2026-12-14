import { createIllustrationComposite3Circle } from "@/framework";

import {
  html5FrontColor,
  paintBrushIsoColor,
  tailwindFrontColor,
} from "../static";

export const tailwindThoughtsIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "tailwind-thoughts",
    illustrations: [tailwindFrontColor, paintBrushIsoColor, html5FrontColor],
    primaryColor: "#008CFF",
  });
