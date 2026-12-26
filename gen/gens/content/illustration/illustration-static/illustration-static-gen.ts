import {
  Gen,
  GenRunnerParams,
  PathFileName,
  assert,
  getGenValues,
} from "@/framework";

import { IllustrationStaticGenModel } from "./illustration-static-gen-model";
import { genSchema } from "./illustration-static-gen-schema";
import { illustrationStaticGenTemplate } from "./illustration-static-gen.template";
import { illustrationStaticIndexGenTemplate } from "./illustrations-static-gen-index.template";

export const illustrationStaticGen: Gen<IllustrationStaticGenModel> = {
  name: "illustration-static",
  schema: genSchema,
  run,
};

async function run(
  genRunnerParams: GenRunnerParams<IllustrationStaticGenModel>,
) {
  const { genUtils } = genRunnerParams;
  const {
    fileWrite,
    fileCopy,
    fileAppendAndSortLines,
    logCommitMessageStructureCreated,
    runPrettier,
  } = genUtils;

  const genValues = await getGenValues(genRunnerParams, genSchema);
  assert(genValues);

  const {
    fields: { inputPathFileName, slug },
    transforms: { slugCamelCase },
  } = genValues;

  const illustrationsStaticPath = `src/content/illustrations/static`;

  const illustrationStaticPath = `${illustrationsStaticPath}/${slug}.ts`;
  fileWrite(illustrationStaticPath, illustrationStaticGenTemplate(genValues));
  runPrettier(illustrationStaticPath);

  const illustrationsStaticIndexPath = `${illustrationsStaticPath}/index.ts`;
  fileAppendAndSortLines(
    illustrationsStaticIndexPath,
    illustrationStaticIndexGenTemplate(genValues),
  );

  const illustrationsImagesPath = `public/images/illustrations/static`;
  const illustrationsImagePath: PathFileName = `${illustrationsImagesPath}/${slug}.png`;

  fileCopy(inputPathFileName, illustrationsImagePath);

  logCommitMessageStructureCreated("illustration-static", slugCamelCase);
}
