import { IllustrationCompositeGenTemplateParams } from "./illustration-composite-gen-template-params";

export function illustrationCompositeGenTemplate(
  params: IllustrationCompositeGenTemplateParams,
) {
  const {
    slug,
    slugCamelCase,
    illustrationNames,
    primaryColorIllustrationRef,
  } = params;

  return `
import { createIllustrationComposite3Circle } from "@/framework";
import { ${illustrationNames} } from "../static";

export const ${slugCamelCase}IllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "${slug}",
    illustrations: [${illustrationNames}],
    primaryColor: ${primaryColorIllustrationRef}.meta.primaryColor,
  });

`.trim();
}
