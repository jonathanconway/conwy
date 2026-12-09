import {
  Gen,
  GenRunnerParams,
  PathFileName,
  checkIsGenSchemaPromptsRunResultUserCancelled,
  getGenSchemaValues,
} from "@/framework";

import { IllustrationStaticGenParams } from "./illustration-static-gen-params";
import { schema } from "./illustration-static-gen-schema";
import { generateIllustrationStaticGenTemplateParams } from "./illustration-static-gen-template-params";
import illustrationStaticFnGen from "./illustration.fn.gen";
import { illustrationsIndexGenTemplate } from "./illustrations.index.gen";

export const illustrationStaticGen: Gen<IllustrationStaticGenParams> = {
  name: "illustration-static",
  schema,
  run,
};

async function run(params: GenRunnerParams) {
  const { genUtils } = params;
  const {
    fileWrite,
    fileCopy,
    fileAppendAndSortLines,
    logCommitMessageStructureCreated,
    runPrettier,
  } = genUtils;

  const genParams = await getGenSchemaValues(genUtils, schema);
  if (checkIsGenSchemaPromptsRunResultUserCancelled(genParams)) {
    return;
  }
  const genTemplateParams = generateIllustrationStaticGenTemplateParams(
    genParams.value,
  );

  const { slug, slugCamelCase } = genTemplateParams;

  const illustrationsStaticPath = `src/content/illustrations/static`;

  const illustrationStaticPath = `${illustrationsStaticPath}/${slug}.ts`;
  fileWrite(illustrationStaticPath, illustrationStaticFnGen(genTemplateParams));
  runPrettier(illustrationStaticPath);

  const illustrationsStaticIndexPath = `${illustrationsStaticPath}/index.ts`;
  fileAppendAndSortLines(
    illustrationsStaticIndexPath,
    illustrationsIndexGenTemplate(genTemplateParams),
  );

  const illustrationsImagesPath = `public/images/illustrations/static`;
  const illustrationsImagePath: PathFileName = `${illustrationsImagesPath}/${slug}.png`;

  fileCopy(genTemplateParams.inputPathFileName, illustrationsImagePath);

  logCommitMessageStructureCreated("illustration-static", slugCamelCase);
}
