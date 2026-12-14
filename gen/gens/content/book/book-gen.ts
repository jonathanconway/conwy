import {
  ContentTypes,
  Gen,
  GenRunnerParams,
  checkIsGenSchemaPromptsRunResultUserCancelled,
} from "@/framework";
import { getGenSchemaValues } from "@/framework";

import { bookGenIndexTemplate } from "./book-gen-index.template";
import { bookGenMetaTemplate } from "./book-gen-meta.template";
import { BookGenParams } from "./book-gen-params";
import { schema } from "./book-gen-schema";
import { generateBookGenTemplateParams } from "./book-gen-template-params";
import { booksGenIndexTemplate } from "./books-gen-index.template";

export const bookGen: Gen<BookGenParams> = {
  name: "book",
  run,
  schema,
};

async function run(genRunnerParams: GenRunnerParams) {
  const { genUtils } = genRunnerParams;
  const {
    fileAppendAndSortLines,
    fileWrite,
    folderWrite,
    logCommitMessageContentCreated,
    runPrettier,
  } = genUtils;

  const bookGenParams = await getGenSchemaValues(genRunnerParams, schema);
  if (checkIsGenSchemaPromptsRunResultUserCancelled(bookGenParams)) {
    return;
  }
  const bookGenTemplateParams = generateBookGenTemplateParams(
    bookGenParams.value,
  );

  const booksPath = `src/content/books`;
  const bookPath = `${booksPath}/${bookGenTemplateParams.slug}`;

  folderWrite(bookPath);

  const bookMetaPath = `${bookPath}/meta.ts`;
  fileWrite(bookMetaPath, bookGenMetaTemplate(bookGenTemplateParams));
  await runPrettier(bookMetaPath);

  const bookIndexPath = `${bookPath}/index.ts`;
  fileWrite(bookIndexPath, bookGenIndexTemplate(bookGenTemplateParams));
  await runPrettier(bookIndexPath);

  const booksIndexPath = `${booksPath}/index.ts`;
  fileAppendAndSortLines(
    booksIndexPath,
    booksGenIndexTemplate(bookGenTemplateParams),
  );
  await runPrettier(booksIndexPath);

  logCommitMessageContentCreated(
    ContentTypes.Article,
    bookGenTemplateParams.slug,
  );
}
