import { UnexpectedSwitchCaseError } from "../utils";

import { GenRunnerParams } from "./gen-runner";
import { GenSchemaField } from "./gen-schema-field";
import { GenSchemaFieldTypes } from "./gen-schema-field-type";
import {
  convertGenSchemaFieldToPromptFieldMultiSelect,
  convertGenSchemaFieldToPromptFieldMultiSelectDynamic,
  convertGenSchemaFieldToPromptFieldSelect,
  convertGenSchemaFieldToPromptFieldSelectDynamic,
  convertGenSchemaFieldToPromptFieldText,
  convertGenSchemaFieldToPromptFieldTextList,
  convertGenSchemaFieldToPromptFieldTextMultiLine,
  convertGenSchemaFieldToPromptFieldYesNo,
} from "./gen-schema-prompt-field-converters";
import { GenSchemaRoot } from "./gen-schema-root";
import { PromptObject } from "./gen-utils";

export async function convertGenSchemaFieldToPromptField<
  TGenSchemaRoot extends GenSchemaRoot,
>(
  name: string,
  genSchemaField: GenSchemaField<
    TGenSchemaRoot,
    TGenSchemaRoot[keyof TGenSchemaRoot]
  >,
  valuesSoFar: Partial<TGenSchemaRoot>,
  genRunnerParams: GenRunnerParams,
): Promise<PromptObject> {
  switch (genSchemaField.type) {
    case GenSchemaFieldTypes.Text:
      return convertGenSchemaFieldToPromptFieldText(
        name,
        genSchemaField,
        valuesSoFar,
        genRunnerParams,
      );
    case GenSchemaFieldTypes.TextMultiLine:
      return convertGenSchemaFieldToPromptFieldTextMultiLine(
        name,
        genSchemaField,
        valuesSoFar,
        genRunnerParams,
      );
    case GenSchemaFieldTypes.TextList:
      return convertGenSchemaFieldToPromptFieldTextList(
        name,
        genSchemaField,
        valuesSoFar,
        genRunnerParams,
      );
    case GenSchemaFieldTypes.YesNo:
      return convertGenSchemaFieldToPromptFieldYesNo(
        name,
        genSchemaField,
        valuesSoFar,
        genRunnerParams,
      );
    case GenSchemaFieldTypes.Select:
      return convertGenSchemaFieldToPromptFieldSelect(
        name,
        genSchemaField,
        valuesSoFar,
        genRunnerParams,
      );
    case GenSchemaFieldTypes.SelectDynamic:
      return convertGenSchemaFieldToPromptFieldSelectDynamic(
        name,
        genSchemaField,
        valuesSoFar,
        genRunnerParams,
      );
    case GenSchemaFieldTypes.MultiSelect:
      return convertGenSchemaFieldToPromptFieldMultiSelect(
        name,
        genSchemaField,
        valuesSoFar,
        genRunnerParams,
      );
    case GenSchemaFieldTypes.MultiSelectDynamic:
      return convertGenSchemaFieldToPromptFieldMultiSelectDynamic(
        name,
        genSchemaField,
        valuesSoFar,
        genRunnerParams,
      );
    default:
      throw new UnexpectedSwitchCaseError(Object.values(GenSchemaFieldTypes));
  }
}
