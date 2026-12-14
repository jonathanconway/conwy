import { checkIsNotNil } from "../../utils";
import { GenRunnerParams } from "../gen-runner";
import { PromptObject } from "../gen-utils";

export async function runGenPromptTextList(
  genRunnerParams: GenRunnerParams,
  prompt: PromptObject,
) {
  const { prompts } = genRunnerParams.genUtils;

  const name = String(prompt.name);
  const answers = await prompts(prompt, {});
  const answer = answers?.[name] as readonly string[];

  return {
    [name]: answer?.filter(checkIsNotNil),
  };
}
