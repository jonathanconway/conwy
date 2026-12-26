import { ModelFieldValidator, ModelFieldValidatorResults } from ".";

import { checkIsPathFileName } from "../utils";

import { ModelFieldValidatorValueSingle } from "./model-field-validator-value";

const validatorTypeName = "PathFileName";

export class PathFileNameValidator<
  TModel extends object,
  TModelField extends TModel[keyof TModel] & ModelFieldValidatorValueSingle,
> implements ModelFieldValidator<TModel, TModelField>
{
  name = PathFileNameValidator.name;

  validate(value: TModelField): ModelFieldValidatorResults {
    return checkIsPathFileName(String(value ?? ""))
      ? []
      : [`Invalid ${validatorTypeName}. ${this.generateHelpText()}`];
  }

  generateHelpText() {
    return "Should be in form: \`<foo>\` or \`<foo>/<bar>(.<baz>)\`. For example: \`layout\` or \`layout/stack\` or \`layout/stack/stack.tsx\`.";
  }
}
