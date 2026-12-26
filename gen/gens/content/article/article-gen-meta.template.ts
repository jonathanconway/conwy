import { ArticleGenModel } from "./article-gen-model";

export function articleGenMetaTemplate(params: ArticleGenModel) {
  const {
    fields: { slug, title, date },
    transforms: { tagsEnumNames },
  } = params;

  return `

import { ArticleMeta, PostTags } from "@/framework";

export const meta: ArticleMeta = {
  title: "${title}",
  blurb: "",
  createdDate: "${date}",
  slug: "${slug}",
  tags: [${tagsEnumNames}],
  socialLinks: [],
  discussionLinks: []
};

`.trim();
}
