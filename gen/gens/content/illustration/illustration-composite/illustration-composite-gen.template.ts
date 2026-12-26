import { IllustrationCompositeGenModel } from "./illustration-composite-gen-model";

// todo: move all these into templates sub folder
export function illustrationCompositeGenTemplate(
  params: IllustrationCompositeGenModel,
) {
  const {
    fields: {
      illustrationStatic1,
      illustrationStatic2,
      illustrationStatic3,
      primaryColorIllustration,
    },
    transforms: { nameKebabCase, nameCamelCase },
  } = params;

  return `
import { createIllustrationComposite3Circle } from "@/framework";
import { ${illustrationStatic1}, ${illustrationStatic2}, ${illustrationStatic3} } from "../static";

export const ${nameCamelCase}IllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "${nameKebabCase}",
    illustrations: [
      ${illustrationStatic1},
      ${illustrationStatic2},
      ${illustrationStatic3},
    ],
    primaryColor: ${primaryColorIllustration}.meta.primaryColor,
  });

`.trim();
}
