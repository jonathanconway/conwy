import { GenRunnerParams } from "../gen-runner";
import { PromptObject } from "../gen-utils";

export async function runGenPromptYesNo(
  genRunnerParams: GenRunnerParams,
  prompt: PromptObject,
) {
  const { prompts } = genRunnerParams.genUtils;

  return await prompts(prompt);
}
