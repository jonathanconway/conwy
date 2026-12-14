import {
  ContentTypes,
  Gen,
  GenRunnerParams,
  checkIsGenSchemaPromptsRunResultUserCancelled,
} from "@/framework";
import { getGenSchemaValues } from "@/framework";

import { microGenContentMdxTemplate } from "./micro-gen-content-mdx.template";
import { microGenIndexTemplate } from "./micro-gen-index.template";
import { microGenMetaTemplate } from "./micro-gen-meta.template";
import { MicroGenParams } from "./micro-gen-params";
import { schema } from "./micro-gen-schema";
import { generateMicroGenTemplateParams } from "./micro-gen-template-params";
import { microsGenIndexTemplate } from "./micros-gen-index.template";

export const microGen: Gen<MicroGenParams> = {
  name: "micro",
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

  const microGenParams = await getGenSchemaValues(genRunnerParams, schema);
  if (checkIsGenSchemaPromptsRunResultUserCancelled(microGenParams)) {
    return;
  }
  const microGenTemplateParams = generateMicroGenTemplateParams(
    microGenParams.value,
  );

  const microsPath = `src/content/micros`;
  const microPath = `${microsPath}/${microGenTemplateParams.slug}`;

  folderWrite(microPath);

  fileWrite(
    `${microPath}/content.mdx`,
    microGenContentMdxTemplate(microGenTemplateParams),
  );

  const microIndexPath = `${microPath}/index.tsx`;
  fileWrite(microIndexPath, microGenIndexTemplate(microGenTemplateParams));
  await runPrettier(microIndexPath);

  const microMetaPath = `${microPath}/meta.ts`;
  fileWrite(microMetaPath, microGenMetaTemplate(microGenTemplateParams));
  await runPrettier(microMetaPath);

  const microsIndexPath = `${microsPath}/index.ts`;
  fileAppendAndSortLines(
    microsIndexPath,
    microsGenIndexTemplate(microGenTemplateParams),
  );
  await runPrettier(microIndexPath);

  logCommitMessageContentCreated(
    ContentTypes.Micro,
    microGenTemplateParams.slug,
  );
}
