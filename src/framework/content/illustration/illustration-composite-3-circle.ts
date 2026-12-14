import { Color as ColorCoreColor } from "color-core";

import { ColorString, createColorRgbFromRgbObject } from "../../utils";

import { createIllustrationBackground } from "./illustration-background";
import {
  IllustrationComposite,
  createIllustrationComposite,
} from "./illustration-composite";
import {
  conwyIllustrationComposite3CircleLayout,
  devIllustrationComposite3CircleLayout,
} from "./illustration-composite-layouts";
import { IllustrationCompositeTypes } from "./illustration-composite-type";
import { IllustrationLayout } from "./illustration-layout";
import { IllustrationStatic } from "./illustration-static";

export interface IllustrationComposite3Circle extends IllustrationComposite {}

export function createIllustrationComposite3Circle(params: {
  readonly slug: string;
  readonly primaryColor: ColorString;
  readonly illustrations: readonly [
    IllustrationStatic,
    IllustrationStatic,
    IllustrationStatic,
  ];
}): IllustrationComposite {
  const canvasSize = {
    w: 400,
    h: 300,
  };

  const primaryColorRgb = createColorRgbFromRgbObject(
    new ColorCoreColor(params.primaryColor).toRgb(),
  );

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

  const [static1, static2, static3] = params.illustrations;

  const illustrations = {
    background,
    static1,
    static2,
    static3,
  };

  const layouts = [
    conwyIllustrationComposite3CircleLayout,
    devIllustrationComposite3CircleLayout,
  ];

  return createIllustrationComposite<
    IllustrationLayout,
    typeof IllustrationCompositeTypes.ThreeCircle
  >({
    illustrations,
    compositeType: IllustrationCompositeTypes.ThreeCircle,
    slug: params.slug,
    primaryColor: params.primaryColor,
    size: canvasSize,
    layouts,
  });
}
