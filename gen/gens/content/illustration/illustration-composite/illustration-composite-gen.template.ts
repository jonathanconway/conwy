import { IllustrationCompositeGenTemplateParams } from "./illustration-composite-gen-template-params";

export function illustrationCompositeGenTemplate(
  params: IllustrationCompositeGenTemplateParams,
) {
  const { slug, slugCamelCase } = params;

  return `
import { createIllustrationComposite3Circle } from "@/framework";

export const ${slugCamelCase}IllustrationComposite =
  createIllustrationComposite3Circle({
    slug: "${slug}",
    illustrations: [],
    primaryColor: "",
  });

`.trim();
}
