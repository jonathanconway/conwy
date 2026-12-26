import { ArticleGenModel } from "./article-gen-model";

export function articleGenIndexTemplate(params: ArticleGenModel) {
  const {
    transforms: { articleName },
  } = params;

  return `

import { Article, ContentTypes } from "@/framework";

import Content from "./content.mdx";
import { meta } from "./meta";

export const ${articleName}Article: Article = {
  type: ContentTypes.Article,
  meta,
  content: <Content />,
};

`.trim();
}
