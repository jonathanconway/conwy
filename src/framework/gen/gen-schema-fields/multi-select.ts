import { GenModel } from "../gen-model";
import { GenSchemaFieldBase } from "../gen-schema-field-base";
import { GenSchemaFieldTypes } from "../gen-schema-field-type";

export interface GenSchemaFieldMultiSelect<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
> extends GenSchemaFieldBase<
    TGenModel,
    TGenModelField,
    typeof GenSchemaFieldTypes.MultiSelect
  > {
  readonly options: readonly string[];
}
