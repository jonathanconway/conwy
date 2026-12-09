import { BookGenTemplateParams } from "./book-gen-template-params";

export const bookGenMetaTemplate = ({
  slug,
  title,
  authorsValues,
  urlItem,
  categoryEnumName,
  statusEnumName,
}: BookGenTemplateParams) =>
  `

import { BookCategories, BookMeta, BookStatuses } from "@/framework/content/book";

export const meta: BookMeta = {
  slug: "${slug}",
  authors: [${authorsValues}],
  status: BookStatuses.${statusEnumName},
  title: "${title}",
  url: ${urlItem},
  category: BookCategories.${categoryEnumName},
};

`.trim();
