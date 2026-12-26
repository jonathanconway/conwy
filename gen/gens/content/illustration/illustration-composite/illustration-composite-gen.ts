import { Gen, GenRunnerParams, assert, getGenValues } from "@/framework";

import { IllustrationCompositeGenModel } from "./illustration-composite-gen-model";
import { genSchema } from "./illustration-composite-gen-schema";
import { illustrationCompositeGenTemplate } from "./illustration-composite-gen.template";
import { illustrationCompositeGenIndexTemplate } from "./illustrations-composite-gen-index.template";

export const illustrationCompositeGen: Gen<IllustrationCompositeGenModel> = {
  name: "illustration-composite",
  run,
  schema: genSchema,
};

async function run(
  genRunnerParams: GenRunnerParams<IllustrationCompositeGenModel>,
) {
  const { genUtils } = genRunnerParams;
  const {
    fileAppendAndSortLines,
    fileWrite,
    logCommitMessageContentCreated,
    runPrettier,
  } = genUtils;

  const genValues = await getGenValues(genRunnerParams, genSchema);
  assert(genValues);

  const {
    transforms: { nameKebabCase },
  } = genValues;

  const illustrationCompositesPath = `src/content/illustrations/composite`;

  const illustrationCompositeFileName = `${nameKebabCase}.ts`;
  const illustrationCompositePath = `${illustrationCompositesPath}/${illustrationCompositeFileName}`;
  fileWrite(
    illustrationCompositePath,
    illustrationCompositeGenTemplate(genValues),
  );
  await runPrettier(illustrationCompositePath);

  const illustrationCompositesIndexPath = `${illustrationCompositesPath}/index.ts`;
  fileAppendAndSortLines(
    illustrationCompositesIndexPath,
    illustrationCompositeGenIndexTemplate(genValues),
  );
  await runPrettier(illustrationCompositesIndexPath);

  logCommitMessageContentCreated("illustration-composite", nameKebabCase);
}
