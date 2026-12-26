import { throwUnexpectedSwitchCaseError } from "../utils";
import { assert } from "../utils/assert";

import { GenModel } from "./gen-model";
import { GenModelFieldsMap } from "./gen-model-fields-map";
import { GenRunnerParams } from "./gen-runner";
import { GenSchema } from "./gen-schema";
import { GenSchemaField } from "./gen-schema-field";
import { generateSchemaFieldLabel } from "./gen-schema-field-label-generate";
import {
  runGenPromptMultiSelect,
  runGenPromptMultiSelectDynamic,
  runGenPromptSelect,
  runGenPromptSelectDynamic,
  runGenPromptText,
  runGenPromptTextList,
  runGenPromptTextMultiLine,
  runGenPromptYesNo,
} from "./gen-schema-field-prompt-runners";
import { GenSchemaFieldTypes } from "./gen-schema-field-type";
import { convertGenSchemaFieldToPromptField } from "./gen-schema-prompt-convert-to";
import {
  createGenSchemaPromptRunResultOk,
  createGenSchemaPromptRunResultUserCancelled,
} from "./gen-schema-prompt-run-result";
import { validateGenSchemaPrompt } from "./gen-schema-prompt-validate";
import { GenSchemaTransformersRoot } from "./gen-schema-transformers-root";
import { PromptObject, PromptsAnswers } from "./gen-utils";

export async function runGenPrompt<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof GenModel["fields"]],
  TGenSchema extends GenSchema<TGenModel>,
  TGenSchemaRoot extends GenModelFieldsMap,
  TGenSchemaTransformersRoot extends GenSchemaTransformersRoot,
  TGenSchemaRootField extends TGenSchemaRoot[keyof TGenSchemaRoot],
  TGenSchemaField extends TGenSchema["fields"][keyof TGenSchema["fields"]],
>(
  genRunnerParams: GenRunnerParams<TGenModel>,
  name: string,
  genSchemaField: TGenSchemaField,
) {
  const prompt = await convertGenSchemaFieldToPromptField<
    TGenModel,
    TGenModelField
  >(name, genSchemaField, genRunnerParams);

  const answer = await getGenPromptAnswer(
    genRunnerParams,
    prompt,
    genSchemaField,
  );

  assert(answer);
  if (!(name in answer)) {
    return createGenSchemaPromptRunResultUserCancelled();
  }

  const answerValue = answer?.[name] as TGenModelField;

  const validationErrors = validateGenSchemaPrompt(genSchemaField, answerValue);
  if (validationErrors.length > 0) {
    console.log(
      [
        `${generateSchemaFieldLabel(name, genSchemaField)} is not valid.`,
        ...validationErrors.map((validationError) => `- ${validationError}`),
      ].join("\n"),
    );
    return await runGenPrompt(genRunnerParams, name, genSchemaField);
  }

  if (!answerValue && genSchemaField.required) {
    console.log(
      `${generateSchemaFieldLabel(name, genSchemaField)} is required.`,
    );
    return await runGenPrompt(genRunnerParams, name, genSchemaField);
  }

  return createGenSchemaPromptRunResultOk(answerValue);
}

async function getGenPromptAnswer<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
>(
  genRunnerParams: GenRunnerParams<TGenModel>,
  prompt: PromptObject,
  genSchemaField: GenSchemaField<TGenModel, TGenModelField>,
): Promise<PromptsAnswers | undefined> {
  switch (genSchemaField.type) {
    case GenSchemaFieldTypes.Text:
      return runGenPromptText(genRunnerParams, prompt);
    case GenSchemaFieldTypes.TextList:
      return runGenPromptTextList(genRunnerParams, prompt);
    case GenSchemaFieldTypes.TextMultiLine:
      return runGenPromptTextMultiLine(genRunnerParams, prompt, genSchemaField);
    case GenSchemaFieldTypes.YesNo:
      return runGenPromptYesNo(genRunnerParams, prompt);
    case GenSchemaFieldTypes.Select:
      return runGenPromptSelect(genRunnerParams, prompt);
    case GenSchemaFieldTypes.SelectDynamic:
      return runGenPromptSelectDynamic(genRunnerParams, prompt);
    case GenSchemaFieldTypes.MultiSelect:
      return runGenPromptMultiSelect(genRunnerParams, prompt);
    case GenSchemaFieldTypes.MultiSelectDynamic:
      return runGenPromptMultiSelectDynamic(genRunnerParams, prompt);
    default:
      throwUnexpectedSwitchCaseError(Object.values(GenSchemaFieldTypes));
  }
}
