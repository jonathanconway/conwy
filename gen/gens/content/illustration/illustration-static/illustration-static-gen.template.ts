import { IllustrationStaticGenModel } from "./illustration-static-gen-model";

export function illustrationStaticGenTemplate(
  params: IllustrationStaticGenModel,
) {
  const {
    fields: { slug, primaryColor },
    transforms: { slugCamelCase },
  } = params;

  return `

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
}
