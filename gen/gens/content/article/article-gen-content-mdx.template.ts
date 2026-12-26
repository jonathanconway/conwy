import { MDX_TEXT_HERE_TOKEN } from "../../../template-utils";

import { ArticleGenModel } from "./article-gen-model";

export function articleGenContentMdxTemplate(params: ArticleGenModel) {
  const {
    fields: { content = MDX_TEXT_HERE_TOKEN },
  } = params;

  return `

${content}

`.trim();
}
