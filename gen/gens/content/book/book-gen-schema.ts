import { kebabCase } from "lodash";

import {
  BookCategories,
  BookStatuses,
  GenSchema,
  GenSchemaFieldTypes,
} from "@/framework";

import { BookGenParams } from "./book-gen-params";

export const schema: GenSchema<BookGenParams> = {
  name: "book",
  fields: {
    title: {
      type: GenSchemaFieldTypes.Text,
      required: true,
    },
    authors: {
      type: GenSchemaFieldTypes.TextList,
      required: true,
    },
    category: {
      type: GenSchemaFieldTypes.Select,
      options: Object.values(BookCategories),
    },
    status: {
      type: GenSchemaFieldTypes.Select,
      options: Object.values(BookStatuses),
      default: BookStatuses.Listed,
    },
    url: {
      type: GenSchemaFieldTypes.Text,
    },
    slug: {
      type: GenSchemaFieldTypes.Text,
      default: ({ valuesSoFar }) => kebabCase(valuesSoFar.title ?? ""),
    },
  },
};
