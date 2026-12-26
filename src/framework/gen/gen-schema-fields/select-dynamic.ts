import { GenModel } from "../gen-model";
import { GenSchemaFieldBase } from "../gen-schema-field-base";
import { GenSchemaFieldDynamicParams } from "../gen-schema-field-dynamic-params";
import { GenSchemaFieldTypes } from "../gen-schema-field-type";

export interface GenSchemaFieldSelectDynamicCreateOptionsParams<
  TGenModel extends GenModel,
> extends GenSchemaFieldDynamicParams<TGenModel> {}

export interface GenSchemaFieldSelectDynamic<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
> extends GenSchemaFieldBase<
    TGenModel,
    TGenModelField,
    typeof GenSchemaFieldTypes.SelectDynamic
  > {
  // todo: should be MaybePromise, same for multi-select-dynamic
  readonly createOptions: (
    params: GenSchemaFieldSelectDynamicCreateOptionsParams<TGenModel>,
  ) => Promise<readonly string[]>;
}
