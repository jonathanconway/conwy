import { GenModel } from "./gen-model";
import { GenRunnerParams } from "./gen-runner";
import { GenSchemaFieldsMap } from "./gen-schema-fields-map";
import { checkIsGenSchemaPromptRunResultUserCancelled } from "./gen-schema-prompt-run-result";
import {
  createGenSchemaPromptsRunResultOk,
  createGenSchemaPromptsRunResultUserCancelled,
} from "./gen-schema-prompts-run-result";
import { runGenPrompt } from "./gen-schema-prompts-run.server";

export async function runGenPrompts<
  TGenModel extends GenModel,
  TGenSchemaFieldsMap extends GenSchemaFieldsMap<TGenModel>,
>(
  genRunnerParams: GenRunnerParams<TGenModel>,
  genSchemaFields: TGenSchemaFieldsMap,
  valuesSoFar: Partial<TGenModel["fields"]>,
) {
  let answers: Partial<TGenModel["fields"]> = { ...valuesSoFar };

  for await (const [name, genSchemaField] of Object.entries(genSchemaFields)) {
    const promptRunResult = await runGenPrompt(
      genRunnerParams,
      name,
      genSchemaField,
    );
    if (checkIsGenSchemaPromptRunResultUserCancelled(promptRunResult)) {
      return createGenSchemaPromptsRunResultUserCancelled();
    }

    const { value: answer } = promptRunResult;

    answers = { ...answers, [name]: answer };
  }

  return createGenSchemaPromptsRunResultOk(answers);
}
