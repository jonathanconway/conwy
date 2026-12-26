import { GenModel } from "../gen-model";
import { GenSchemaFieldBase } from "../gen-schema-field-base";
import { GenSchemaFieldDynamicParams } from "../gen-schema-field-dynamic-params";
import { GenSchemaFieldTypes } from "../gen-schema-field-type";

export interface GenSchemaFieldMultiSelectDynamicCreateOptionsParams<
  TGenModel extends GenModel,
> extends GenSchemaFieldDynamicParams<TGenModel> {}

export interface GenSchemaFieldMultiSelectDynamic<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
> extends GenSchemaFieldBase<
    TGenModel,
    TGenModelField,
    typeof GenSchemaFieldTypes.MultiSelectDynamic
  > {
  readonly createOptions: (
    params: GenSchemaFieldMultiSelectDynamicCreateOptionsParams<TGenModel>,
  ) => Promise<readonly string[]>;
}
