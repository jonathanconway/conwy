import {
  ContentTypes,
  Gen,
  GenRunnerParams,
  checkIsGenSchemaPromptsRunResultUserCancelled,
} from "@/framework";
import { getGenSchemaValues } from "@/framework";

import { ideaGenBlurbMdxTemplate } from "./idea-gen-blurb-mdx.template";
import { ideaGenContentMdxTemplate } from "./idea-gen-content-mdx.template";
import { ideaGenIndexTemplate } from "./idea-gen-index.template";
import { ideaGenMetaTemplate } from "./idea-gen-meta.template";
import { IdeaGenParams } from "./idea-gen-params";
import { schema } from "./idea-gen-schema";
import { generateIdeaGenTemplateParams } from "./idea-gen-template-params";
import { ideasGenIndexTemplate } from "./ideas-gen-index.template";

export const ideaGen: Gen<IdeaGenParams> = {
  name: "idea",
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

  const ideaGenParams = await getGenSchemaValues(genRunnerParams, schema);
  if (checkIsGenSchemaPromptsRunResultUserCancelled(ideaGenParams)) {
    return;
  }
  const ideaGenTemplateParams = generateIdeaGenTemplateParams(
    ideaGenParams.value,
  );

  const { slug } = ideaGenTemplateParams;

  const ideasPath = `src/content/ideas`;
  const ideaPath = `${ideasPath}/${slug}`;

  folderWrite(ideaPath);

  fileWrite(
    `${ideaPath}/blurb.mdx`,
    ideaGenBlurbMdxTemplate(ideaGenTemplateParams),
  );

  fileWrite(
    `${ideaPath}/content.mdx`,
    ideaGenContentMdxTemplate(ideaGenTemplateParams),
  );

  const ideaIndexPath = `${ideaPath}/index.tsx`;
  fileWrite(ideaIndexPath, ideaGenIndexTemplate(ideaGenTemplateParams));
  runPrettier(ideaIndexPath);

  const ideaMetaPath = `${ideaPath}/meta.ts`;
  fileWrite(ideaMetaPath, ideaGenMetaTemplate(ideaGenTemplateParams));
  runPrettier(ideaMetaPath);

  const ideasIndexPath = `${ideasPath}/index.ts`;
  fileAppendAndSortLines(
    ideasIndexPath,
    ideasGenIndexTemplate(ideaGenTemplateParams),
  );
  runPrettier(ideasIndexPath);

  logCommitMessageContentCreated(ContentTypes.Idea, slug);
}
