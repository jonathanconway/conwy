import { GenRunnerParams } from "./gen-runner";
import { GenSchemaFields } from "./gen-schema";
import { checkIsGenSchemaPromptRunResultUserCancelled } from "./gen-schema-prompt-run-result";
import {
  createGenSchemaPromptsRunResultOk,
  createGenSchemaPromptsRunResultUserCancelled,
} from "./gen-schema-prompts-run-result";
import { runGenPrompt } from "./gen-schema-prompts-run.server";
import { GenSchemaRoot } from "./gen-schema-root";

export async function runGenPrompts<TGenSchemaRoot extends GenSchemaRoot>(
  genRunnerParams: GenRunnerParams,
  genSchemaFields: GenSchemaFields<TGenSchemaRoot>,
  valuesSoFar: Partial<TGenSchemaRoot>,
) {
  let answers: Partial<TGenSchemaRoot> = { ...valuesSoFar };

  for await (const [name, genSchemaField] of Object.entries(genSchemaFields)) {
    const promptRunResult = await runGenPrompt(
      genRunnerParams,
      name,
      genSchemaField,
      answers,
    );
    if (checkIsGenSchemaPromptRunResultUserCancelled(promptRunResult)) {
      return createGenSchemaPromptsRunResultUserCancelled();
    }

    const { value: answer } = promptRunResult;

    answers = { ...answers, [name]: answer };
  }

  return createGenSchemaPromptsRunResultOk(answers);
}
