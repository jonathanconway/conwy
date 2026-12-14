import { throwUnexpectedSwitchCaseError } from "../utils";
import { assert } from "../utils/assert";

import { GenRunnerParams } from "./gen-runner";
import { GenSchemaField } from "./gen-schema-field";
import { generateSchemaFieldLabel } from "./gen-schema-field-label-generate";
import { GenSchemaFieldTypes } from "./gen-schema-field-type";
import { convertGenSchemaFieldToPromptField } from "./gen-schema-prompt-convert-to";
import {
  runGenPromptMultiSelect,
  runGenPromptMultiSelectDynamic,
  runGenPromptSelect,
  runGenPromptSelectDynamic,
  runGenPromptText,
  runGenPromptTextList,
  runGenPromptTextMultiLine,
  runGenPromptYesNo,
} from "./gen-schema-prompt-field-runners";
import {
  createGenSchemaPromptRunResultOk,
  createGenSchemaPromptRunResultUserCancelled,
} from "./gen-schema-prompt-run-result";
import { validateGenSchemaPrompt } from "./gen-schema-prompt-validate";
import { GenSchemaRoot } from "./gen-schema-root";
import { PromptObject, PromptsAnswers } from "./gen-utils";

export async function runGenPrompt<
  TGenSchemaRoot extends GenSchemaRoot,
  TGenSchemaRootField extends TGenSchemaRoot[keyof TGenSchemaRoot],
>(
  genRunnerParams: GenRunnerParams,
  name: string,
  genSchemaField: GenSchemaField<TGenSchemaRoot, TGenSchemaRootField>,
  valuesSoFar: Partial<TGenSchemaRoot>,
) {
  const prompt = await convertGenSchemaFieldToPromptField<TGenSchemaRoot>(
    name,
    genSchemaField,
    valuesSoFar,
    genRunnerParams,
  );

  const answer = await getGenPromptAnswer(
    genRunnerParams,
    prompt,
    genSchemaField,
  );

  assert(answer);
  if (!(name in answer)) {
    return createGenSchemaPromptRunResultUserCancelled();
  }

  const answerValue = answer?.[name] as TGenSchemaRoot[keyof TGenSchemaRoot];

  const validationErrors = validateGenSchemaPrompt(genSchemaField, answerValue);
  if (validationErrors.length > 0) {
    console.log(
      [
        `${generateSchemaFieldLabel(name, genSchemaField)} is not valid.`,
        ...validationErrors.map((validationError) => `- ${validationError}`),
      ].join("\n"),
    );
    return await runGenPrompt(
      genRunnerParams,
      name,
      genSchemaField,
      valuesSoFar,
    );
  }

  if (!answerValue && genSchemaField.required) {
    console.log(
      `${generateSchemaFieldLabel(name, genSchemaField)} is required.`,
    );
    return await runGenPrompt(
      genRunnerParams,
      name,
      genSchemaField,
      valuesSoFar,
    );
  }

  return createGenSchemaPromptRunResultOk(answerValue);
}

async function getGenPromptAnswer<TGenSchemaRoot extends GenSchemaRoot>(
  genRunnerParams: GenRunnerParams,
  prompt: PromptObject,
  genSchemaField: GenSchemaField<
    TGenSchemaRoot,
    TGenSchemaRoot[keyof TGenSchemaRoot]
  >,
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
