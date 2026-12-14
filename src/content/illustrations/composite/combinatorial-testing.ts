import { createIllustrationComposite3Circle } from "@/framework";

import {
  cubeDynamicClayIllustrationStatic,
  labDynamicColorIllustrationStatic,
  tableIllustrationStatic,
} from "../static";

export const combinatorialTestingIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "combinatorial-testing",
    illustrations: [
      tableIllustrationStatic,
      labDynamicColorIllustrationStatic,
      cubeDynamicClayIllustrationStatic,
    ],
    primaryColor: labDynamicColorIllustrationStatic.meta.primaryColor,
  });
