import {
  Gen,
  GenRunnerParams,
  GenUtils,
  PathFileName,
  checkIsGenSchemaPromptsRunResultUserCancelled,
  getGenSchemaValues,
} from "@/framework";

import { IllustrationStaticGenParams } from "./illustration-static-gen-params";
import { schema } from "./illustration-static-gen-schema";
import {
  IllustrationStaticGenTemplateParams,
  generateIllustrationStaticGenTemplateParams,
} from "./illustration-static-gen-template-params";
import illustrationStaticFnGen from "./illustration.fn.gen";
import { illustrationsIndexGenTemplate } from "./illustrations.index.gen";

export const illustrationStaticGen: Gen<IllustrationStaticGenParams> = {
  name: "illustration-static",
  schema,
  run,
};

async function run(genRunnerParams: GenRunnerParams) {
  const { genUtils } = genRunnerParams;
  const {
    fileWrite,
    fileCopy,
    fileAppendAndSortLines,
    logCommitMessageStructureCreated,
    runPrettier,
  } = genUtils;

  const genParams = await getGenSchemaValues(genRunnerParams, schema);
  if (checkIsGenSchemaPromptsRunResultUserCancelled(genParams)) {
    return;
  }
  const genTemplateParams = generateIllustrationStaticGenTemplateParams(
    genParams.value,
  );

  const { slug, slugCamelCase } = genTemplateParams;

  const illustrationsStaticPath = `src/content/illustrations/static`;

  const illustrationStaticPath = `${illustrationsStaticPath}/${slug}.ts`;

  const primaryColor = await getPrimaryColorFromInputOrImagePalette(
    genUtils,
    genTemplateParams,
  );
  const genTemplateParamsWithPrimaryColor = {
    ...genTemplateParams,
    primaryColor,
  };
  fileWrite(
    illustrationStaticPath,
    illustrationStaticFnGen(genTemplateParamsWithPrimaryColor),
  );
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

async function getPrimaryColorFromInputOrImagePalette(
  genUtils: GenUtils,
  genTemplateParams: IllustrationStaticGenTemplateParams,
) {
  if (genTemplateParams.primaryColor.trim()) {
    return genTemplateParams.primaryColor;
  }

  const { generateColorPaletteFromImage } = genUtils;
  const inputImageColorPalette = await generateColorPaletteFromImage(
    genTemplateParams.inputPathFileName,
  );
  return inputImageColorPalette.primaryColor;
}
