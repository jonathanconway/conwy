import { GenSchema, GenSchemaFieldTypes, UrlValidator } from "@/framework";

import { RedirectGenParams } from "./redirect-gen-params";

export const schema: GenSchema<RedirectGenParams> = {
  name: "redirect",
  fields: {
    url: {
      type: GenSchemaFieldTypes.Text,
      validators: [
        new UrlValidator<RedirectGenParams, RedirectGenParams["url"]>(),
      ],
    },
    slug: {
      type: GenSchemaFieldTypes.Text,
    },
  },
};
