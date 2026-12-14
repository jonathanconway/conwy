import { ModelFieldValidator, ModelFieldValidatorResults } from ".";

import { checkIsColorString } from "../utils";

import { ModelFieldValidatorValueSingle } from "./model-field-validator-value";

export class ColorStringValidator<
  TModel extends object,
  TModelField extends TModel[keyof TModel] & ModelFieldValidatorValueSingle,
> implements ModelFieldValidator<TModel, TModelField>
{
  validate(value: TModelField): ModelFieldValidatorResults {
    if (value === "") {
      return [];
    }

    return checkIsColorString(String(value ?? ""))
      ? []
      : [`Invalid color string. ${this.generateHelpText()}`];
  }

  generateHelpText() {
    return "Should be: yyyy-mm-dd. For example: 2025-01-01.";
  }
}
