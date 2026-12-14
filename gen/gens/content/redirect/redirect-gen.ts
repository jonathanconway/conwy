import {
  Gen,
  GenRunnerParams,
  checkIsGenSchemaPromptsRunResultUserCancelled,
} from "@/framework";
import { getGenSchemaValues } from "@/framework";

import { RedirectGenParams } from "./redirect-gen-params";
import { schema } from "./redirect-gen-schema";
import { redirectsGenIndexTemplate } from "./redirects-gen-index.template";

export const redirectGen: Gen<RedirectGenParams> = {
  name: "redirect",
  run,
  schema,
};

async function run(genRunnerParams: GenRunnerParams) {
  const { genUtils } = genRunnerParams;
  const {
    fileAppendToConstObject,
    logCommitMessageContentCreated,
    runPrettier,
  } = genUtils;

  const redirectGenParams = await getGenSchemaValues(genRunnerParams, schema);
  if (checkIsGenSchemaPromptsRunResultUserCancelled(redirectGenParams)) {
    return;
  }

  const redirectsPath = `src/content/redirects/redirects.ts`;

  fileAppendToConstObject(
    redirectsPath,
    "REDIRECTS",
    "Redirects",
    redirectsGenIndexTemplate(redirectGenParams.value),
  );
  await runPrettier(redirectsPath);

  logCommitMessageContentCreated("redirect", redirectGenParams.value.slug);
}
