import {
  GenSchema,
  GenSchemaFieldTypes,
  assert,
  generateSlugFromText,
} from "@/framework";

import { PromptGenParams } from "./prompt-gen-params";

export const schema: GenSchema<PromptGenParams> = {
  name: "micro",
  fields: {
    title: {
      type: GenSchemaFieldTypes.Text,
      required: true,
    },
    content: {
      type: GenSchemaFieldTypes.TextMultiLine,
    },
    slug: {
      type: GenSchemaFieldTypes.Text,
      default: ({ valuesSoFar }) => {
        assert(valuesSoFar.title);
        return generateSlugFromText(valuesSoFar.title);
      },
    },
  },
};
