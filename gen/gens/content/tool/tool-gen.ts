import {
  ContentTypes,
  Gen,
  GenRunnerParams,
  checkIsGenSchemaPromptsRunResultUserCancelled,
} from "@/framework";
import { getGenSchemaValues } from "@/framework/server";

import { toolGenIndexTemplate } from "./tool-gen-index.template";
import { toolGenMetaTemplate } from "./tool-gen-meta.template";
import { ToolGenParams } from "./tool-gen-params";
import { schema } from "./tool-gen-schema";
import { generateToolGenTemplateParams } from "./tool-gen-template-params";
import { toolsGenIndexTemplate } from "./tools-gen-index.template";

export const toolGen: Gen<ToolGenParams> = {
  name: "tool",
  run,
  schema,
};

async function run(params: GenRunnerParams) {
  const { genUtils } = params;
  const {
    fileAppendAndSortLines,
    fileWrite,
    folderWrite,
    logCommitMessageContentCreated,
    runPrettier,
  } = genUtils;

  const toolGenParams = await getGenSchemaValues(genUtils, schema);
  if (checkIsGenSchemaPromptsRunResultUserCancelled(toolGenParams)) {
    return;
  }
  const toolGenTemplateParams = generateToolGenTemplateParams(
    toolGenParams.value,
  );

  const toolsPath = `src/content/tools`;
  const toolPath = `${toolsPath}/${toolGenTemplateParams.slug}`;

  folderWrite(toolPath);

  const toolMetaPath = `${toolPath}/meta.ts`;
  fileWrite(toolMetaPath, toolGenMetaTemplate(toolGenTemplateParams));
  await runPrettier(toolMetaPath);

  const toolIndexPath = `${toolPath}/index.ts`;
  fileWrite(toolIndexPath, toolGenIndexTemplate(toolGenTemplateParams));
  await runPrettier(toolIndexPath);

  const toolsIndexPath = `${toolsPath}/index.ts`;
  fileAppendAndSortLines(
    toolsIndexPath,
    toolsGenIndexTemplate(toolGenTemplateParams),
  );
  await runPrettier(toolsIndexPath);

  logCommitMessageContentCreated(ContentTypes.Tool, toolGenTemplateParams.slug);
}
