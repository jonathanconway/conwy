import {
  ContentTypes,
  Gen,
  GenRunnerParams,
  checkIsGenSchemaPromptsRunResultUserCancelled,
} from "@/framework";
import { getGenSchemaValues } from "@/framework";

import { studiesGenIndexTemplate } from "./studies-gen-index.template";
import { studyGenIndexTemplate } from "./study-gen-index.template";
import { StudyGenParams } from "./study-gen-params";
import { schema } from "./study-gen-schema";
import { generateStudyGenTemplateParams } from "./study-gen-template-params";

export const studyGen: Gen<StudyGenParams> = {
  name: "study",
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

  const studyGenParams = await getGenSchemaValues(genRunnerParams, schema);
  if (checkIsGenSchemaPromptsRunResultUserCancelled(studyGenParams)) {
    return;
  }
  const studyGenTemplateParams = generateStudyGenTemplateParams(
    studyGenParams.value,
  );

  const studiesPath = `src/content/studies`;

  const studyIndexPath = `${studiesPath}/${studyGenTemplateParams.slug}.ts`;
  fileWrite(studyIndexPath, studyGenIndexTemplate(studyGenTemplateParams));
  await runPrettier(studyIndexPath);

  const studiesIndexPath = `${studiesPath}/index.ts`;
  fileAppendAndSortLines(
    studiesIndexPath,
    studiesGenIndexTemplate(studyGenTemplateParams),
  );
  await runPrettier(studiesIndexPath);

  logCommitMessageContentCreated(
    ContentTypes.Study,
    studyGenTemplateParams.slug,
  );
}
