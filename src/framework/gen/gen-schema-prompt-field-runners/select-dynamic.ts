import { GenRunnerParams } from "../gen-runner";
import { PromptChoice, PromptObject } from "../gen-utils";

export async function runGenPromptSelectDynamic(
  genRunnerParams: GenRunnerParams,
  prompt: PromptObject,
) {
  const { prompts } = genRunnerParams.genUtils;
  console.log("runGenPromptSelectDynamic prompt", prompt);

  const answers = await prompts(prompt);
  console.log("runGenPromptSelectDynamic answers", answers);
  const name = String(prompt.name);
  const answer = answers?.[name] as number;
  const choices = (prompt.choices ?? []) as readonly PromptChoice[];
  // console.log("runGenPromptSelectDynamic choices", choices);
  // console.log("runGenPromptSelectDynamic name", name);
  // console.log("runGenPromptSelectDynamic answer", answer);

  const choice = choices[answer].title;
  return { [name]: choice };
}
