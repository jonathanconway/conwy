import { GenSchema, GenSchemaFieldTypes } from "@/framework";

import { FragmentGenParams } from "./fragment-gen-params";

export const schema: GenSchema<FragmentGenParams> = {
  name: "fragment",
  fields: {
    slug: {
      type: GenSchemaFieldTypes.Text,
    },
    content: {
      type: GenSchemaFieldTypes.TextMultiLine,
    },
  },
};
