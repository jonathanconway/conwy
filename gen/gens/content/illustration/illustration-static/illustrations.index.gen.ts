import { IllustrationStaticGenTemplateParams } from "./illustration-static-gen-template-params";

export function illustrationsIndexGenTemplate(
  params: IllustrationStaticGenTemplateParams,
) {
  const { slug } = params;

  return `

export * from "./${slug}";

`.trim();
}
