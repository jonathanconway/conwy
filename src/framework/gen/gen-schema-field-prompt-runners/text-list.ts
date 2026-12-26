import { checkIsNotNil } from "../../utils";
import { GenModel } from "../gen-model";
import { GenModelFieldsMap } from "../gen-model-fields-map";
import { GenModelTransformsMap } from "../gen-model-transforms-map";
import { GenRunnerParams } from "../gen-runner";
import { PromptObject } from "../gen-utils";

export async function runGenPromptTextList<
  TGenModelFieldsMap extends GenModelFieldsMap,
  TGenModelTransformsMap extends GenModelTransformsMap,
  TGenModel extends GenModel<TGenModelFieldsMap, TGenModelTransformsMap>,
>(genRunnerParams: GenRunnerParams<TGenModel>, prompt: PromptObject) {
  const { prompts } = genRunnerParams.genUtils;

  const name = String(prompt.name);
  const answers = await prompts(prompt, {});
  const answer = answers?.[name] as readonly string[];

  return {
    [name]: answer?.filter(checkIsNotNil),
  };
}
