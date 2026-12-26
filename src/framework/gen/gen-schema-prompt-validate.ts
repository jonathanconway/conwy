import { GenModel } from "./gen-model";
import { GenSchemaField } from "./gen-schema-field";

export function validateGenSchemaPrompt<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
>(
  genSchemaField: GenSchemaField<TGenModel, TGenModelField>,
  answerValue: TGenModelField,
) {
  // Skip validation if field is not required and empty
  if (!genSchemaField.required && String(answerValue) === null) {
    return [];
  }

  // Run each validator
  const validationErrors = [];
  for (const validator of genSchemaField.validators ?? []) {
    validationErrors.push(...validator.validate(answerValue));
  }
  return validationErrors;
}
