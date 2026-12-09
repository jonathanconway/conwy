import {
  GenSchema,
  GenSchemaFieldTypes,
  PathFileNameValidator,
} from "@/framework";

import { IllustrationStaticGenParams } from "./illustration-static-gen-params";

export const schema: GenSchema<IllustrationStaticGenParams> = {
  name: "component",
  fields: {
    slug: {
      type: GenSchemaFieldTypes.Text,
      required: true,
    },
    primaryColor: {
      type: GenSchemaFieldTypes.Text,
      // todo: ColorValidator
      validators: [],
    },
    inputPathFileName: {
      type: GenSchemaFieldTypes.Text,
      validators: [new PathFileNameValidator()],
    },
  },
};
