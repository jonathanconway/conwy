import { ModelFieldValidator, ModelFieldValidatorResults } from ".";

import { checkIsSlug } from "../content";

import { ModelFieldValidatorValueSingle } from "./model-field-validator-value";

const validatorTypeName = "Slug";

export class SlugValidator<
  TModel extends object,
  TModelField extends TModel[keyof TModel] & ModelFieldValidatorValueSingle,
> implements ModelFieldValidator<TModel, TModelField>
{
  name = SlugValidator.name;

  validate(value: TModelField): ModelFieldValidatorResults {
    return checkIsSlug(String(value ?? ""))
      ? []
      : [`Invalid ${validatorTypeName}. ${this.generateHelpText()}`];
  }

  generateHelpText() {
    return "Should be kebab case starting with alpha. For example: \`foo-bar\`.";
  }
}
