import {
  ContentTypes,
  Gen,
  GenRunnerParams,
  checkIsGenSchemaPromptsRunResultUserCancelled,
} from "@/framework";
import { getGenSchemaValues } from "@/framework";

import { articleGenContentMdxTemplate } from "./article-gen-content-mdx.template";
import { articleGenIndexTemplate } from "./article-gen-index.template";
import { articleGenMetaTemplate } from "./article-gen-meta.template";
import { ArticleGenParams } from "./article-gen-params";
import { schema } from "./article-gen-schema";
import { generateArticleGenTemplateParams } from "./article-gen-template-params";
import { articlesGenIndexTemplate } from "./articles-gen-index.template";

export const articleGen: Gen<ArticleGenParams> = {
  name: "article",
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

  const articleGenParams = await getGenSchemaValues(genRunnerParams, schema);
  if (checkIsGenSchemaPromptsRunResultUserCancelled(articleGenParams)) {
    return;
  }
  const articleGenTemplateParams = generateArticleGenTemplateParams(
    articleGenParams.value,
  );

  const articlesPath = `src/content/articles`;
  const articlePath = `${articlesPath}/${articleGenTemplateParams.slug}`;

  folderWrite(articlePath);

  fileWrite(
    `${articlePath}/content.mdx`,
    articleGenContentMdxTemplate(articleGenTemplateParams),
  );

  const articleIndexPath = `${articlePath}/index.tsx`;
  fileWrite(
    articleIndexPath,
    articleGenIndexTemplate(articleGenTemplateParams),
  );
  runPrettier(articleIndexPath);

  const articleMetaPath = `${articlePath}/meta.ts`;
  fileWrite(articleMetaPath, articleGenMetaTemplate(articleGenTemplateParams));
  runPrettier(articleMetaPath);

  const articlesIndexPath = `${articlesPath}/index.ts`;
  fileAppendAndSortLines(
    articlesIndexPath,
    articlesGenIndexTemplate(articleGenTemplateParams),
  );
  runPrettier(articlesIndexPath);

  logCommitMessageContentCreated(
    ContentTypes.Article,
    articleGenTemplateParams.slug,
  );
}
