import {
  Gen,
  GenRunnerParams,
  checkIsGenSchemaPromptsRunResultUserCancelled,
} from "@/framework";
import { getGenSchemaValues } from "@/framework/server";

import { IllustrationCompositeGenParams } from "./illustration-composite-gen-params";
import { schema } from "./illustration-composite-gen-schema";
import { generateIllustrationCompositeGenTemplateParams } from "./illustration-composite-gen-template-params";
import { illustrationCompositesGenIndexTemplate } from "./illustrations-composite-gen-index.template";

export const illustrationCompositeGen: Gen<IllustrationCompositeGenParams> = {
  name: "illustration-composite",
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

  const illustrationCompositeGenParams = await getGenSchemaValues(
    genUtils,
    schema,
  );
  if (
    checkIsGenSchemaPromptsRunResultUserCancelled(
      illustrationCompositeGenParams,
    )
  ) {
    return;
  }
  const illustrationCompositeGenTemplateParams =
    generateIllustrationCompositeGenTemplateParams(
      illustrationCompositeGenParams.value,
    );

  const illustrationCompositesPath = `src/content/illustrations/composite`;

  const illustrationCompositePath = `${illustrationCompositesPath}/${illustrationCompositeGenTemplateParams.slug}.ts`;
  fileWrite(
    illustrationCompositePath,
    illustrationCompositesGenIndexTemplate(
      illustrationCompositeGenTemplateParams,
    ),
  );
  await runPrettier(illustrationCompositePath);

  const illustrationCompositesIndexPath = `${illustrationCompositesPath}/index.ts`;
  fileAppendAndSortLines(
    illustrationCompositesIndexPath,
    illustrationCompositesGenIndexTemplate(
      illustrationCompositeGenTemplateParams,
    ),
  );
  await runPrettier(illustrationCompositesIndexPath);

  logCommitMessageContentCreated(
    "illustration-composite",
    illustrationCompositeGenTemplateParams.slug,
  );
}
