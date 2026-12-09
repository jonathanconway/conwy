import { IllustrationCompositeGenTemplateParams } from "./illustration-composite-gen-template-params";

export function illustrationCompositesGenIndexTemplate({
  slug,
}: IllustrationCompositeGenTemplateParams) {
  return `

export * from "./${slug}";

`.trim();
}
