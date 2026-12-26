import { ModelFieldValidator, ModelFieldValidatorResults } from ".";

import { checkIsColorString } from "../utils";

import { ModelFieldValidatorValueSingle } from "./model-field-validator-value";

export class ColorStringValidator<
  TModel extends object,
  TModelField extends TModel[keyof TModel] & ModelFieldValidatorValueSingle,
> implements ModelFieldValidator<TModel, TModelField>
{
  name = ColorStringValidator.name;

  validate(value: TModelField): ModelFieldValidatorResults {
    if (value === "") {
      return [];
    }

    return checkIsColorString(String(value ?? ""))
      ? []
      : [`Invalid color string. ${this.generateHelpText()}`];
  }

  generateHelpText() {
    return "Should be hex or rgb value. For example: #efefef or rgb(239, 239, 239).";
  }
}
