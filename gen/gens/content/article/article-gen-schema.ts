import { kebabCase } from "lodash";

import { GenSchema, GenSchemaFieldTypes, PostTags } from "@/framework";

import { ArticleGenParams } from "./article-gen-params";

export const schema: GenSchema<ArticleGenParams> = {
  name: "article",
  fields: {
    title: {
      type: GenSchemaFieldTypes.Text,
    },
    slug: {
      type: GenSchemaFieldTypes.Text,
      default: ({ valuesSoFar }) => kebabCase(valuesSoFar.title ?? ""),
    },
    content: {
      type: GenSchemaFieldTypes.TextMultiLine,
    },
    tags: {
      type: GenSchemaFieldTypes.MultiSelect,
      options: Object.values(PostTags),
    },
  },
};
