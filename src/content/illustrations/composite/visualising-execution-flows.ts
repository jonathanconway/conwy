import { createIllustrationComposite3Circle } from "@/framework";

import {
  codeBracesIllustrationStatic,
  pathIllustrationStatic,
  zoomDynamicColorIllustrationStatic,
} from "../static";

export const visualisingExecutionFlowsIllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "visualising-execution-flows",
    illustrations: [
      codeBracesIllustrationStatic,
      pathIllustrationStatic,
      zoomDynamicColorIllustrationStatic,
    ],
    primaryColor: pathIllustrationStatic.meta.primaryColor,
  });
