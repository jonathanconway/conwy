import { GenRunnerParams } from "../gen-runner";
import { PromptChoice, PromptObject } from "../gen-utils";

export async function runGenPromptSelect(
  genRunnerParams: GenRunnerParams,
  prompt: PromptObject,
) {
  const { prompts } = genRunnerParams.genUtils;

  const answers = await prompts(prompt);
  const name = String(prompt.name);
  const answer = answers?.[name] as number;
  const choices = (prompt.choices ?? []) as readonly PromptChoice[];
  const choice = choices[answer].title;
  return { [name]: choice };
}
