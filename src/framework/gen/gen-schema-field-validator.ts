import { ModelFieldValidator, ModelFieldValidatorValue } from "../validation";

import { GenModel } from "./gen-model";

export type GenSchemaFieldValidator<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel[keyof TGenModel["fields"]] &
    ModelFieldValidatorValue,
> = ModelFieldValidator<TGenModel["fields"], TGenModelField>;
