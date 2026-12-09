import { IllustrationStaticGenTemplateParams } from "./illustration-static-gen-template-params";

export default ({
  slug,
  slugCamelCase,
  primaryColor,
}: IllustrationStaticGenTemplateParams) =>
  `

import { createIllustrationStatic } from "@/framework";

export const ${slugCamelCase}IllustrationStatic = createIllustrationStatic({
  slug: "${slug}",${
    primaryColor
      ? `
  primaryColor: "${primaryColor}",
`
      : ""
  }
});

`.trim();
