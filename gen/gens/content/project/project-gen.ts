import {
  ContentTypes,
  Gen,
  GenRunnerParams,
  checkIsGenSchemaPromptsRunResultUserCancelled,
} from "@/framework";
import { getGenSchemaValues } from "@/framework";

import { projectGenContentMdxTemplate } from "./project-gen-content-mdx.template";
import { projectGenIndexTemplate } from "./project-gen-index.template";
import { projectGenMetaTemplate } from "./project-gen-meta.template";
import { ProjectGenParams } from "./project-gen-params";
import { schema } from "./project-gen-schema";
import { generateProjectGenTemplateParams } from "./project-gen-template-params";
import { projectsGenIndexTemplate } from "./projects-gen-index.template";

export const projectGen: Gen<ProjectGenParams> = {
  name: "project",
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

  const projectGenParams = await getGenSchemaValues(genRunnerParams, schema);
  if (checkIsGenSchemaPromptsRunResultUserCancelled(projectGenParams)) {
    return;
  }
  const projectGenTemplateParams = generateProjectGenTemplateParams(
    projectGenParams.value,
  );
  const projectSlug = projectGenTemplateParams.slug;

  const projectsPath = `src/content/projects`;
  const projectPath = `${projectsPath}/${projectSlug}`;

  folderWrite(projectPath);

  fileWrite(
    `${projectPath}/content.mdx`,
    projectGenContentMdxTemplate(projectGenTemplateParams),
  );

  const projectMetaPath = `${projectPath}/meta.ts`;
  fileWrite(projectMetaPath, projectGenMetaTemplate(projectGenTemplateParams));
  await runPrettier(projectMetaPath);

  const projectIndexPath = `${projectPath}/index.tsx`;
  fileWrite(
    projectIndexPath,
    projectGenIndexTemplate(projectGenTemplateParams),
  );
  await runPrettier(projectIndexPath);

  const projectsIndexPath = `${projectsPath}/index.ts`;
  fileAppendAndSortLines(
    projectsIndexPath,
    projectsGenIndexTemplate(projectGenTemplateParams),
  );
  await runPrettier(projectsIndexPath);

  const projectImagesPath = `public/images/projects/${projectSlug}`;
  folderWrite(projectImagesPath);

  logCommitMessageContentCreated(
    ContentTypes.Article,
    projectGenTemplateParams.slug,
  );
}
