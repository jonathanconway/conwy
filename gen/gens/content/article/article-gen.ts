import {
  ContentTypes,
  Gen,
  GenRunnerParams,
  assert,
  getGenValues,
} from "@/framework";

import { articleGenContentMdxTemplate } from "./article-gen-content-mdx.template";
import { articleGenIndexTemplate } from "./article-gen-index.template";
import { articleGenMetaTemplate } from "./article-gen-meta.template";
import { ArticleGenModel } from "./article-gen-model";
import { genSchema } from "./article-gen-schema";
import { articlesGenIndexTemplate } from "./articles-gen-index.template";

export const articleGen: Gen<ArticleGenModel> = {
  name: "article",
  run,
  schema: genSchema,
};

async function run(genRunnerParams: GenRunnerParams<ArticleGenModel>) {
  const { genUtils } = genRunnerParams;
  const {
    fileAppendAndSortLines,
    fileWrite,
    folderWrite,
    logCommitMessageContentCreated,
    runPrettier,
  } = genUtils;

  const genValues = await getGenValues(genRunnerParams, genSchema);
  assert(genValues);

  const {
    fields: { slug },
  } = genValues;

  const articlesPath = `src/content/articles`;
  const articlePath = `${articlesPath}/${slug}`;

  folderWrite(articlePath);

  fileWrite(
    `${articlePath}/content.mdx`,
    articleGenContentMdxTemplate(genValues),
  );

  const articleIndexPath = `${articlePath}/index.tsx`;
  fileWrite(articleIndexPath, articleGenIndexTemplate(genValues));
  runPrettier(articleIndexPath);

  const articleMetaPath = `${articlePath}/meta.ts`;
  fileWrite(articleMetaPath, articleGenMetaTemplate(genValues));
  runPrettier(articleMetaPath);

  const articlesIndexPath = `${articlesPath}/index.ts`;
  fileAppendAndSortLines(
    articlesIndexPath,
    articlesGenIndexTemplate(genValues),
  );
  runPrettier(articlesIndexPath);

  logCommitMessageContentCreated(ContentTypes.Article, slug);
}
