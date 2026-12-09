import { kebabCase } from "lodash";

import {
  CommunityCategories,
  GenSchema,
  GenSchemaFieldTypes,
} from "@/framework";

import { CommunityGenParams } from "./community-gen-params";

export const schema: GenSchema<CommunityGenParams> = {
  name: "book",
  fields: {
    title: {
      type: GenSchemaFieldTypes.Text,
      required: true,
    },
    slug: {
      type: GenSchemaFieldTypes.Text,
      default: ({ valuesSoFar }) => kebabCase(valuesSoFar.title ?? ""),
    },
    shortBlurb: {
      type: GenSchemaFieldTypes.TextMultiLine,
    },
    url: {
      type: GenSchemaFieldTypes.Text,
    },
    category: {
      type: GenSchemaFieldTypes.Select,
      options: Object.values(CommunityCategories),
    },
  },
};
