import { IllustrationLayout } from "@/framework";

import { IllustrationCompositeTargets } from "../illustration-composite-target";

const size = {
  w: 800,
  h: 337,
};

const staticDiameter = 150;
const margin = (size.h - staticDiameter) / 2;

export const devIllustrationComposite3CircleLayout: IllustrationLayout = {
  name: "dev-illustration-composite-3-circle",
  fileNameSuffix: "dev",
  filePathTarget: IllustrationCompositeTargets.Out,
  size,
  slots: {
    static1: {
      position: {
        x: size.w / 2 - staticDiameter / 2 - margin - staticDiameter,
        y: margin,
      },
      size: {
        w: staticDiameter,
        h: staticDiameter,
      },
    },
    static2: {
      position: {
        x: size.w / 2 - staticDiameter / 2,
        y: margin,
      },
      size: {
        w: staticDiameter,
        h: staticDiameter,
      },
    },
    static3: {
      position: {
        x: size.w / 2 + staticDiameter / 2 + margin,
        y: margin,
      },
      size: {
        w: staticDiameter,
        h: staticDiameter,
      },
    },
    background: {
      position: {
        x: 0,
        y: 0,
      },
      size: {
        w: "100%",
        h: "100%",
      },
    },
  },
};
