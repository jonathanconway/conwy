import { camelCase, kebabCase } from "lodash";
import { DateTime } from "luxon";

import {
  BookCategories,
  BookStatuses,
  DateString,
  Url,
  assert,
  checkIsDateString,
  to,
} from "@/framework";
import { getEnumName } from "@/framework/gen/gen-utils.server";

import { BookGenParams } from "./book-gen-params";

export interface BookGenTemplateParams extends BookGenParams {
  readonly bookName: string;
  readonly date: DateString;

  readonly authorsValues: string;
  readonly urlItem: string;

  readonly categoryEnumName: string;

  readonly statusEnumName: string;
}

export function generateBookGenTemplateParams(
  params: BookGenParams,
): BookGenTemplateParams {
  const {
    title,
    slug,
    authors,
    category = BookCategories.SoftwareDevelopment,
    url,
    status,
  } = params;

  const authorsValues = authors.map(to(JSON.stringify)).join(", ");

  const bookName = camelCase(title);

  const date = DateTime.now().toFormat("yyyy-MM-dd");
  assert(checkIsDateString(date));

  const categoryEnumName = getEnumName(BookCategories, category);

  const urlItem = url ? `"${url}"` : "undefined";

  const statusEnumName = getEnumName(BookStatuses, status);

  return {
    title,
    slug,

    authors,
    authorsValues,

    category,
    categoryEnumName,

    url,
    urlItem,

    status,
    statusEnumName,

    bookName,

    date,
  };
}
