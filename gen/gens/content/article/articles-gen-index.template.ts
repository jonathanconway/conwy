import { ArticleGenModel } from "./article-gen-model";

export function articlesGenIndexTemplate(params: ArticleGenModel) {
  const {
    fields: { slug },
  } = params;

  return `

export * from "./${slug}";

`.trim();
}
