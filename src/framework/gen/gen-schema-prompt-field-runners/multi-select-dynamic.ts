import { GenRunnerParams } from "../gen-runner";
import { PromptChoice, PromptObject } from "../gen-utils";

export async function runGenPromptMultiSelectDynamic(
  genRunnerParams: GenRunnerParams,
  prompt: PromptObject,
) {
  const { prompts } = genRunnerParams.genUtils;

  console.log("runGenPromptMultiSelectDynamic prompt", prompt);
  const answers = await prompts(prompt);
  console.log("runGenPromptMultiSelectDynamic answers", answers);

  const name = String(prompt.name);
  const answer = answers?.[name] as number[];
  const choices = (prompt.choices ?? []) as readonly PromptChoice[];
  const selectedChoices = answer.map(
    (answerChoice) => choices[answerChoice].title,
  );
  return { [name]: selectedChoices };
}
