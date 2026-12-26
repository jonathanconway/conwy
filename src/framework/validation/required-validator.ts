import { ModelFieldValidator, ModelFieldValidatorResults } from "../validation";

import { ModelFieldValidatorValueSingle } from "./model-field-validator-value";

export class RequiredValidator<
  TModel extends object,
  TModelField extends TModel[keyof TModel] & ModelFieldValidatorValueSingle,
> implements ModelFieldValidator<TModel, TModelField>
{
  name = RequiredValidator.name;

  validate(value: TModelField): ModelFieldValidatorResults {
    return !!value ? [] : [`Invalid answer. ${this.generateHelpText()}`];
  }

  generateHelpText() {
    return "Value is required and cannot be left blank.";
  }
}
