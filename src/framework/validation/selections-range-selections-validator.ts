import { ModelFieldValidator, ModelFieldValidatorResults } from ".";

import { ModelFieldValidatorValueArray } from "./model-field-validator-value";

export class SelectionsRangeValidator<
  TModel extends object,
  TModelField extends TModel[keyof TModel] & ModelFieldValidatorValueArray,
> implements ModelFieldValidator<TModel, TModelField>
{
  name = SelectionsRangeValidator.name;

  private _range: [number, number];

  public get range() {
    return this._range;
  }

  constructor(range: [number, number]) {
    this._range = range;
  }

  validate(value: TModelField): ModelFieldValidatorResults {
    const [min, max] = this._range;
    if (value.length < min || value.length > max) {
      return [`Invalid number of selections. ${this.generateHelpText()}`];
    }

    return [];
  }

  generateHelpText() {
    const [min, max] = this._range;
    return `Select a minimum of ${min} and maximum of ${max} of items.`;
  }
}
