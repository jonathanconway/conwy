import { MaybePromise } from "../utils";

import { GenModel } from "./gen-model";
import { GenUtils } from "./gen-utils";

export type GenSchemaFieldDefault<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
> =
  | GenSchemaFieldDefaultValue<TGenModel, TGenModelField>
  | GenSchemaFieldDefaultFunction<TGenModel, TGenModelField>;

export type GenSchemaFieldDefaultValue<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
> = TGenModelField;

export interface GenSchemaFieldDefaultFunctionParams<
  TGenModel extends GenModel,
> {
  readonly valuesSoFar: Partial<TGenModel["fields"]>;
  readonly genUtils: GenUtils;
}

export type GenSchemaFieldDefaultFunction<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
> = (
  params: GenSchemaFieldDefaultFunctionParams<TGenModel>,
) => MaybePromise<TGenModelField>;
