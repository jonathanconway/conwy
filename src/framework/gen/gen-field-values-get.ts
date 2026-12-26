import { omit } from "lodash";

import { GenModel } from "./gen-model";
import { GenRunnerParams } from "./gen-runner";
import { GenSchema } from "./gen-schema";
import { convertGenSchemaToCommandOptionValues } from "./gen-schema-command-convert-to";
import { generateSchemaFieldLabel } from "./gen-schema-field-label-generate";
import { GenSchemaFieldsMap } from "./gen-schema-fields-map";
import { runGenPrompts } from "./gen-schema-prompt-run.server";
import {
  checkIsGenSchemaPromptsRunResultUserCancelled,
  createGenSchemaPromptsRunResultOk,
} from "./gen-schema-prompts-run-result";

export async function getGenFieldValues<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
  TGenSchema extends GenSchema<TGenModel>,
>(genRunnerParams: GenRunnerParams<TGenModel>, genSchema: TGenSchema) {
  const { genUtils } = genRunnerParams;
  const commandOptionValues = await convertGenSchemaToCommandOptionValues(
    genUtils,
    genSchema.fields,
    genSchema.name,
  );

  const genSchemaExceptCommandOptionValue = omit(
    genSchema.fields,
    Object.keys(commandOptionValues),
  ) as GenSchemaFieldsMap<TGenModel>;

  const promptsAnswer = await runGenPrompts(
    genRunnerParams,
    genSchemaExceptCommandOptionValue,
    commandOptionValues,
  );

  if (checkIsGenSchemaPromptsRunResultUserCancelled(promptsAnswer)) {
    console.log("Generator process cancelled.");
    return promptsAnswer;
  }

  const promptsAnswerValues = promptsAnswer.value;

  const combinedValues = {
    ...commandOptionValues,
    ...promptsAnswerValues,
  };

  console.table(
    Object.entries(combinedValues).map(([key, value]) => [
      generateSchemaFieldLabel(key, genSchema.fields[key]),
      value,
    ]),
  );

  return createGenSchemaPromptsRunResultOk(combinedValues);
}
