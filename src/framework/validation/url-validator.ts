import { checkIsUrl } from "../content";
import { ModelFieldValidator, ModelFieldValidatorResults } from "../validation";

import { ModelFieldValidatorValueSingle } from "./model-field-validator-value";

const validatorTypeName = "Url";

export class UrlValidator<
  TModel extends object,
  TModelField extends TModel[keyof TModel] & ModelFieldValidatorValueSingle,
> implements ModelFieldValidator<TModel, TModelField>
{
  name = UrlValidator.name;

  validate(value: TModelField): ModelFieldValidatorResults {
    return checkIsUrl(String(value ?? ""))
      ? []
      : [`Invalid ${validatorTypeName}. ${this.generateHelpText()}`];
  }

  generateHelpText() {
    return "Should be in form: [<host>://]<host>.<top-level-domain>. For example: https://google.com";
  }
}
