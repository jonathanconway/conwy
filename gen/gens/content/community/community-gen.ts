import {
  ContentTypes,
  Gen,
  GenRunnerParams,
  checkIsGenSchemaPromptsRunResultUserCancelled,
} from "@/framework";
import { getGenSchemaValues } from "@/framework";

import { communitiesGenIndexTemplate } from "./communities-gen-index.template";
import { communityGenBlurbShortMdxTemplate } from "./community-gen-blurb-short-mdx.template";
import { communityGenIndexTemplate } from "./community-gen-index.template";
import { CommunityGenParams } from "./community-gen-params";
import { schema } from "./community-gen-schema";
import { generateCommunityGenTemplateParams } from "./community-gen-template-params";

export const communityGen: Gen<CommunityGenParams> = {
  name: "community",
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

  const communityGenParams = await getGenSchemaValues(genRunnerParams, schema);
  if (checkIsGenSchemaPromptsRunResultUserCancelled(communityGenParams)) {
    return;
  }
  const communityGenTemplateParams = generateCommunityGenTemplateParams(
    communityGenParams.value,
  );

  const { slug } = communityGenTemplateParams;

  const communitiesPath = `src/content/communities`;
  const communityPath = `${communitiesPath}/${slug}`;

  folderWrite(communityPath);

  fileWrite(
    `${communityPath}/blurb-short.mdx`,
    communityGenBlurbShortMdxTemplate(communityGenTemplateParams),
  );

  const communityIndexPath = `${communityPath}/index.tsx`;
  fileWrite(
    communityIndexPath,
    communityGenIndexTemplate(communityGenTemplateParams),
  );
  runPrettier(communityIndexPath);

  const communitiesIndexPath = `${communitiesPath}/index.ts`;
  fileAppendAndSortLines(
    communitiesIndexPath,
    communitiesGenIndexTemplate(communityGenTemplateParams),
  );
  runPrettier(communitiesIndexPath);

  logCommitMessageContentCreated(ContentTypes.Community, slug);
}
