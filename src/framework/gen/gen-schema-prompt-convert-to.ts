import { UnexpectedSwitchCaseError } from "../utils";

import { GenModel } from "./gen-model";
import { GenRunnerParams } from "./gen-runner";
import { GenSchemaField } from "./gen-schema-field";
import {
  convertGenSchemaFieldToPromptFieldMultiSelect,
  convertGenSchemaFieldToPromptFieldMultiSelectDynamic,
  convertGenSchemaFieldToPromptFieldSelect,
  convertGenSchemaFieldToPromptFieldSelectDynamic,
  convertGenSchemaFieldToPromptFieldText,
  convertGenSchemaFieldToPromptFieldTextList,
  convertGenSchemaFieldToPromptFieldTextMultiLine,
  convertGenSchemaFieldToPromptFieldYesNo,
} from "./gen-schema-field-prompt-converters";
import { GenSchemaFieldTypes } from "./gen-schema-field-type";
import { PromptObject } from "./gen-utils";

export async function convertGenSchemaFieldToPromptField<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
>(
  name: string,
  genSchemaField: GenSchemaField<TGenModel, TGenModelField>,
  genRunnerParams: GenRunnerParams<TGenModel>,
): Promise<PromptObject> {
  switch (genSchemaField.type) {
    case GenSchemaFieldTypes.Text:
      return convertGenSchemaFieldToPromptFieldText(
        name,
        genSchemaField,
        genRunnerParams,
      );
    case GenSchemaFieldTypes.TextMultiLine:
      return convertGenSchemaFieldToPromptFieldTextMultiLine(
        name,
        genSchemaField,
        genRunnerParams,
      );
    case GenSchemaFieldTypes.TextList:
      return convertGenSchemaFieldToPromptFieldTextList(
        name,
        genSchemaField,
        genRunnerParams,
      );
    case GenSchemaFieldTypes.YesNo:
      return convertGenSchemaFieldToPromptFieldYesNo(
        name,
        genSchemaField,
        genRunnerParams,
      );
    case GenSchemaFieldTypes.Select:
      return convertGenSchemaFieldToPromptFieldSelect(
        name,
        genSchemaField,
        genRunnerParams,
      );
    case GenSchemaFieldTypes.SelectDynamic:
      return convertGenSchemaFieldToPromptFieldSelectDynamic(
        name,
        genSchemaField,
        genRunnerParams,
      );
    case GenSchemaFieldTypes.MultiSelect:
      return convertGenSchemaFieldToPromptFieldMultiSelect(
        name,
        genSchemaField,
        genRunnerParams,
      );
    case GenSchemaFieldTypes.MultiSelectDynamic:
      return convertGenSchemaFieldToPromptFieldMultiSelectDynamic(
        name,
        genSchemaField,
        genRunnerParams,
      );
    default:
      throw new UnexpectedSwitchCaseError(Object.values(GenSchemaFieldTypes));
  }
}
