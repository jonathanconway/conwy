import { IllustrationStaticGenModel } from "./illustration-static-gen-model";

export function illustrationStaticIndexGenTemplate(
  params: IllustrationStaticGenModel,
) {
  const {
    fields: { slug },
  } = params;

  return `

export * from "./${slug}";

`.trim();
}
