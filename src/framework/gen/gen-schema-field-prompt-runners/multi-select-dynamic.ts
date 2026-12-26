import { GenModel } from "../gen-model";
import { GenModelFieldsMap } from "../gen-model-fields-map";
import { GenModelTransformsMap } from "../gen-model-transforms-map";
import { GenRunnerParams } from "../gen-runner";
import { PromptChoice, PromptObject } from "../gen-utils";

export async function runGenPromptMultiSelectDynamic<
  TGenModelFieldsMap extends GenModelFieldsMap,
  TGenModelTransformsMap extends GenModelTransformsMap,
  TGenModel extends GenModel<TGenModelFieldsMap, TGenModelTransformsMap>,
>(genRunnerParams: GenRunnerParams<TGenModel>, prompt: PromptObject) {
  const { prompts } = genRunnerParams.genUtils;

  const answers = await prompts(prompt);
  const name = String(prompt.name);
  const answer = answers?.[name] as number[];
  const choices = (prompt.choices ?? []) as readonly PromptChoice[];
  const selectedChoices = answer.map(
    (answerChoice) => choices[answerChoice].title,
  );

  return { [name]: selectedChoices };
}
