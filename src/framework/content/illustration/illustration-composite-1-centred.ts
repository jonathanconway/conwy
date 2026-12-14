import { Color as ColorCoreColor } from "color-core";

import { ColorString, createColorRgbFromRgbObject } from "../../utils";

import { createIllustrationBackground } from "./illustration-background";
import {
  IllustrationComposite,
  createIllustrationComposite,
} from "./illustration-composite";
import { conwyIllustrationComposite1CentredLayout } from "./illustration-composite-layouts/conwy-illustration-composite-1-centred";
import { IllustrationCompositeTypes } from "./illustration-composite-type";
import {
  IllustrationLayout,
  IllustrationLayoutSlot,
} from "./illustration-layout";
import { IllustrationStatic } from "./illustration-static";

// interface IllustrationLayout1CentredLayout extends IllustrationLayout {
//   readonly slots: {
//     readonly static: IllustrationLayoutSlot;
//   };
// }

export interface IllustrationComposite1Centred extends IllustrationComposite {}

export function createIllustrationComposite1Centred(params: {
  readonly slug: string;
  readonly primaryColor: ColorString;
  readonly illustration: IllustrationStatic;
}): IllustrationComposite {
  const canvasSize = {
    w: 400,
    h: 300,
  };

  const primaryColorRgb = createColorRgbFromRgbObject(
    new ColorCoreColor(params.primaryColor).toRgb(),
  );

  // todo: extract
  const background = createIllustrationBackground({
    slug: `${params.slug}--bg`,
    size: {
      w: "100%",
      h: "100%",
    },
    colorStops: [
      {
        color: `rgba(${primaryColorRgb},0)` as ColorString,
        offset: 0,
      },
      {
        color: `rgba(${primaryColorRgb},0.25)` as ColorString,
        offset: 1,
      },
    ],
  });

  const illustrations = {
    background,
    static: params.illustration,
  };

  return createIllustrationComposite<
    IllustrationLayout,
    typeof IllustrationCompositeTypes.OneCentred
  >({
    compositeType: IllustrationCompositeTypes.OneCentred,
    illustrations,
    slug: params.slug,
    primaryColor: params.primaryColor,
    size: canvasSize,
    layouts: [conwyIllustrationComposite1CentredLayout],
  });
}
