import { IllustrationLayout } from "@/framework";

import { IllustrationCompositeTargets } from "../illustration-composite-target";

const size = {
  w: 400,
  h: 300,
};

const staticDiameter = 200;

export const conwyIllustrationComposite1CentredLayout: IllustrationLayout = {
  name: "conwy-illustration-composite-1-centred",
  fileNameSuffix: "",
  filePathTarget: IllustrationCompositeTargets.Public,
  size,
  slots: {
    static1: {
      position: {
        x: size.w / 2 - staticDiameter / 2,
        y: size.h / 2 - staticDiameter / 2,
      },
      size: {
        w: staticDiameter,
        h: staticDiameter,
      },
    },
  },
};
