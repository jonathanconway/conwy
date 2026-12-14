import {
  ContentTypes,
  Gen,
  GenRunnerParams,
  checkIsGenSchemaPromptsRunResultUserCancelled,
} from "@/framework";
import { getGenSchemaValues } from "@/framework";

import { fragmentGenContentMdxTemplate } from "./fragment-gen-content-mdx.template";
import { fragmentGenIndexTemplate } from "./fragment-gen-index.template";
import { FragmentGenParams } from "./fragment-gen-params";
import { schema } from "./fragment-gen-schema";
import { generateFragmentGenTemplateParams } from "./fragment-gen-template-params";
import { fragmentsGenIndexTemplate } from "./fragments-gen-index.template";

export const fragmentGen: Gen<FragmentGenParams> = {
  name: "fragment",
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

  const fragmentGenParams = await getGenSchemaValues(genRunnerParams, schema);
  if (checkIsGenSchemaPromptsRunResultUserCancelled(fragmentGenParams)) {
    return;
  }
  const fragmentGenTemplateParams = generateFragmentGenTemplateParams(
    fragmentGenParams.value,
  );

  const { slug } = fragmentGenTemplateParams;

  const fragmentsPath = `src/content/fragments`;
  const fragmentPath = `${fragmentsPath}/${slug}`;

  folderWrite(fragmentPath);

  fileWrite(
    `${fragmentPath}/content.mdx`,
    fragmentGenContentMdxTemplate(fragmentGenTemplateParams),
  );

  const fragmentIndexPath = `${fragmentPath}/index.tsx`;
  fileWrite(
    fragmentIndexPath,
    fragmentGenIndexTemplate(fragmentGenTemplateParams),
  );
  await runPrettier(fragmentIndexPath);

  const fragmentsIndexPath = `${fragmentsPath}/index.ts`;
  fileAppendAndSortLines(
    fragmentsIndexPath,
    fragmentsGenIndexTemplate(fragmentGenTemplateParams),
  );
  await runPrettier(fragmentsIndexPath);

  logCommitMessageContentCreated(
    ContentTypes.Article,
    fragmentGenTemplateParams.slug,
  );
}
