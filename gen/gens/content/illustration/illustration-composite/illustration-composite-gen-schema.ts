import { GenSchema, GenSchemaFieldTypes, SlugValidator } from "@/framework";

import { IllustrationCompositeGenParams } from "./illustration-composite-gen-params";

export const schema: GenSchema<IllustrationCompositeGenParams> = {
  name: "illustration-composite",
  fields: {
    slug: {
      type: GenSchemaFieldTypes.Text,
      validators: [new SlugValidator()],
    },
  },
};
