import { BookGenTemplateParams } from "./book-gen-template-params";

export const bookGenIndexTemplate = ({ bookName }: BookGenTemplateParams) =>
  `

import { Book, ContentTypes } from "@/framework";

import { meta } from "./meta";

export const ${bookName}Book: Book = {
  type: ContentTypes.Book,
  meta,
};

`.trim();
