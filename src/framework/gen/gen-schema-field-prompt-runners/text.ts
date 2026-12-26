import { GenModel } from "../gen-model";
import { GenModelFieldsMap } from "../gen-model-fields-map";
import { GenModelTransformsMap } from "../gen-model-transforms-map";
import { GenRunnerParams } from "../gen-runner";
import { PromptObject } from "../gen-utils";

export async function runGenPromptText<
  TGenModelFieldsMap extends GenModelFieldsMap,
  TGenModelTransformsMap extends GenModelTransformsMap,
  TGenModel extends GenModel<TGenModelFieldsMap, TGenModelTransformsMap>,
>(genRunnerParams: GenRunnerParams<TGenModel>, prompt: PromptObject) {
  const { prompts } = genRunnerParams.genUtils;

  return await prompts(prompt, {});
}
