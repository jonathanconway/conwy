import { kebabCase } from "lodash";

import {
  CaseTypes,
  DateStringValidator,
  GenSchema,
  GenSchemaFieldTypes,
  GenSchemaTransformerTypes,
  PostTags,
  SelectionsRangeValidator,
  nowAsDateString,
} from "@/framework";

import { ArticleGenModel } from "./article-gen-model";

export const genSchema: GenSchema<ArticleGenModel> = {
  name: "article",
  fields: {
    title: {
      type: GenSchemaFieldTypes.Text,
    },
    slug: {
      type: GenSchemaFieldTypes.Text,
      default: ({ valuesSoFar }) => kebabCase(valuesSoFar.title ?? ""),
    },
    date: {
      type: GenSchemaFieldTypes.Text,
      validators: [new DateStringValidator()],
      default: nowAsDateString,
    },
    content: {
      type: GenSchemaFieldTypes.TextMultiLine,
    },
    tags: {
      type: GenSchemaFieldTypes.MultiSelect,
      options: Object.keys(PostTags),
      validators: [new SelectionsRangeValidator([1, 3])],
    },
  },
  transforms: {
    tagsEnumNames: {
      type: GenSchemaTransformerTypes.EnumNames,
      sourceFieldKey: "tags",
    },
    articleName: {
      type: GenSchemaTransformerTypes.Case,
      caseType: CaseTypes.Camel,
      sourceFieldKey: "title",
    },
  },
};
