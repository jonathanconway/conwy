import {
  ContentTypes,
  Gen,
  GenRunnerParams,
  checkIsGenSchemaPromptsRunResultUserCancelled,
} from "@/framework";
import { getGenSchemaValues } from "@/framework";

import { promptGenContentMdxTemplate } from "./prompt-gen-content-mdx.template";
import { promptGenIndexTemplate } from "./prompt-gen-index.template";
import { promptGenMetaTemplate } from "./prompt-gen-meta.template";
import { PromptGenParams } from "./prompt-gen-params";
import { schema } from "./prompt-gen-schema";
import { generatePromptGenTemplateParams } from "./prompt-gen-template-params";
import { promptsGenIndexTemplate } from "./prompts-gen-index.template";

export const promptGen: Gen<PromptGenParams> = {
  name: "prompt",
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

  const promptGenParams = await getGenSchemaValues(genRunnerParams, schema);
  if (checkIsGenSchemaPromptsRunResultUserCancelled(promptGenParams)) {
    return;
  }
  const promptGenTemplateParams = generatePromptGenTemplateParams(
    promptGenParams.value,
  );

  const promptsPath = `src/content/prompts`;
  const promptPath = `${promptsPath}/${promptGenTemplateParams.slug}`;

  folderWrite(promptPath);

  fileWrite(
    `${promptPath}/content.mdx`,
    promptGenContentMdxTemplate(promptGenTemplateParams),
  );

  const promptIndexPath = `${promptPath}/index.tsx`;
  fileWrite(promptIndexPath, promptGenIndexTemplate(promptGenTemplateParams));
  await runPrettier(promptIndexPath);

  const promptMetaPath = `${promptPath}/meta.ts`;
  fileWrite(promptMetaPath, promptGenMetaTemplate(promptGenTemplateParams));
  await runPrettier(promptMetaPath);

  const promptsIndexPath = `${promptsPath}/index.ts`;
  fileAppendAndSortLines(
    promptsIndexPath,
    promptsGenIndexTemplate(promptGenTemplateParams),
  );
  await runPrettier(promptIndexPath);

  logCommitMessageContentCreated(
    ContentTypes.Article,
    promptGenTemplateParams.slug,
  );
}
