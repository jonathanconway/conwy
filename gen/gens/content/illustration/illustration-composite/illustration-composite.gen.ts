import {
  Gen,
  GenRunnerParams,
  checkIsGenSchemaPromptsRunResultUserCancelled,
  getGenSchemaValues,
} from "@/framework";

import { schema } from "./illustration-composite-gen-schema";
import { generateIllustrationCompositeGenTemplateParams } from "./illustration-composite-gen-template-params";
import { illustrationCompositeGenTemplate } from "./illustration-composite-gen.template";
import { IllustrationCompositeGenParams } from "./illustration.params";
import { illustrationCompositesGenIndexTemplate } from "./illustrations-composite-gen-index.template";

export const illustrationCompositeGen: Gen<IllustrationCompositeGenParams> = {
  name: "illustration-static",
  schema,
  run,
};

export async function run(params: GenRunnerParams) {
  const { genUtils } = params;
  const {
    fileAppendAndSortLines,
    fileWrite,
    logCommitMessageContentCreated,

    runPrettier,
  } = genUtils;

  const genParams = await getGenSchemaValues(genUtils, schema);
  if (checkIsGenSchemaPromptsRunResultUserCancelled(genParams)) {
    return;
  }
  const genTemplateParams = generateIllustrationCompositeGenTemplateParams(
    genParams.value,
  );

  const { slug } = genTemplateParams;

  const illustrationsCompositePath = `src/content/illustrations/composite`;

  const illustrationCompositePathFilename = `${illustrationsCompositePath}/${slug}.ts`;
  fileWrite(
    illustrationCompositePathFilename,
    illustrationCompositeGenTemplate(genTemplateParams),
  );
  runPrettier(illustrationCompositePathFilename);

  const illustrationsCompositeIndexPath = `${illustrationsCompositePath}/index.ts`;
  fileAppendAndSortLines(
    illustrationsCompositeIndexPath,
    illustrationCompositesGenIndexTemplate(genTemplateParams),
  );

  logCommitMessageContentCreated("illustration-composite", slug);
}
