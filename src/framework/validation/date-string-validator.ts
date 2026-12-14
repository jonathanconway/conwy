import { checkIsDateString } from "../content";
import { ModelFieldValidator, ModelFieldValidatorResults } from "../validation";

import { ModelFieldValidatorValueSingle } from "./model-field-validator-value";

const validatorTypeName = "DateString";

export class DateStringValidator<
  TModel extends object,
  TModelField extends TModel[keyof TModel] & ModelFieldValidatorValueSingle,
> implements ModelFieldValidator<TModel, TModelField>
{
  validate(value: TModelField): ModelFieldValidatorResults {
    return checkIsDateString(String(value ?? ""))
      ? []
      : [`Invalid ${validatorTypeName}. ${this.generateHelpText()}`];
  }

  generateHelpText() {
    return "Should be: yyyy-mm-dd. For example: 2025-01-01.";
  }
}
