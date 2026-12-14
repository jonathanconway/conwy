import { throwUnexpectedSwitchCaseError } from "../utils";
import { checkIsNotNil } from "../utils/typing";

import { GenSchemaField } from "./gen-schema-field";
import { GenSchemaFieldTypes } from "./gen-schema-field-type";
import { GenSchemaRoot } from "./gen-schema-root";

export function generateSchemaFieldHint<
  TGenSchemaRoot extends GenSchemaRoot,
  TGenSchemaRootField extends TGenSchemaRoot[keyof TGenSchemaRoot],
>(
  genSchemaField: GenSchemaField<TGenSchemaRoot, TGenSchemaRootField>,
  includeInputInstructions = true,
) {
  const inputInstructions = includeInputInstructions
    ? generateSchemaFieldInputInstructions(genSchemaField)
    : undefined;

  const description = genSchemaField.description;

  const validationHelpTexts = (
    genSchemaField.validators?.map((validator) =>
      validator.generateHelpText(),
    ) ?? []
  )
    .filter(checkIsNotNil)
    .join("\n");

  return [inputInstructions, description, validationHelpTexts]
    .filter(checkIsNotNil)
    .join("\n");
}

export function generateSchemaFieldInputInstructions<
  TGenSchemaRoot extends GenSchemaRoot,
  TGenSchemaRootField extends TGenSchemaRoot[keyof TGenSchemaRoot],
>(genSchemaField: GenSchemaField<TGenSchemaRoot, TGenSchemaRootField>) {
  switch (genSchemaField.type) {
    case GenSchemaFieldTypes.Text:
      return "Input text in one line.";
    case GenSchemaFieldTypes.TextList:
      return "Input values separated by comma: ','.";
    case GenSchemaFieldTypes.TextMultiLine:
      return "Input text line by line. Leave a blank line when done.";
    case GenSchemaFieldTypes.YesNo:
      return "Select yes or no.";
    case GenSchemaFieldTypes.Select:
    case GenSchemaFieldTypes.SelectDynamic:
      return "Select one of the available choices.";
    case GenSchemaFieldTypes.MultiSelect:
    case GenSchemaFieldTypes.MultiSelectDynamic:
      return "Select one or more of the available choices.";
    default:
      throwUnexpectedSwitchCaseError(Object.values(GenSchemaFieldTypes));
  }
}
