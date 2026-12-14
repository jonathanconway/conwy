import {
  Gen,
  GenRunnerParams,
  checkIsGenSchemaPromptsRunResultUserCancelled,
} from "@/framework";
import { getGenSchemaValues } from "@/framework";

import { IllustrationCompositeGenParams } from "./illustration-composite-gen-params";
import { schema } from "./illustration-composite-gen-schema";
import { generateIllustrationCompositeGenTemplateParams } from "./illustration-composite-gen-template-params";
import { illustrationCompositeGenTemplate } from "./illustration-composite-gen.template";
import { illustrationCompositesGenIndexTemplate } from "./illustrations-composite-gen-index.template";

export const illustrationCompositeGen: Gen<IllustrationCompositeGenParams> = {
  name: "illustration-composite",
  run,
  schema,
};

async function run(genRunnerParams: GenRunnerParams) {
  const { genUtils } = genRunnerParams;
  const {
    fileAppendAndSortLines,
    fileWrite,
    logCommitMessageContentCreated,
    runPrettier,
  } = genUtils;

  const illustrationCompositeGenParams = await getGenSchemaValues(
    genRunnerParams,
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
    illustrationCompositeGenTemplate(illustrationCompositeGenTemplateParams),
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
