import {
  GenSchema,
  GenSchemaFieldTypes,
  UrlValidator,
  assert,
  generateSlugFromText,
} from "@/framework";

import { ToolGenParams } from "./tool-gen-params";

export const schema: GenSchema<ToolGenParams> = {
  name: "tool",
  fields: {
    title: {
      type: GenSchemaFieldTypes.Text,
      required: true,
    },
    slug: {
      type: GenSchemaFieldTypes.Text,
      default: ({ valuesSoFar }) => {
        assert(valuesSoFar.title);
        return generateSlugFromText(valuesSoFar.title);
      },
    },
    category: {
      type: GenSchemaFieldTypes.Text,
    },
    url: {
      type: GenSchemaFieldTypes.Text,
      validators: [new UrlValidator<ToolGenParams, ToolGenParams["url"]>()],
    },
    operatingSystems: {
      options: ["Windows", "Mac", "Linux"],
      type: GenSchemaFieldTypes.MultiSelect,
    },
    mainImage: {
      type: GenSchemaFieldTypes.Text,
    },
    description: {
      type: GenSchemaFieldTypes.Text,
    },
    usage: {
      type: GenSchemaFieldTypes.Text,
    },
    section: {
      type: GenSchemaFieldTypes.Text,
    },
  },
};
