import { IllustrationCompositeGenModel } from "./illustration-composite-gen-model";

export function illustrationCompositeGenIndexTemplate({
  transforms: { nameKebabCase },
}: IllustrationCompositeGenModel) {
  return `

export * from "./${nameKebabCase}";

`.trim();
}
