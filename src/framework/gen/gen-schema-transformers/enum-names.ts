import { GenModel } from "../gen-model";
import { GenSchemaTransformerBase } from "../gen-schema-transformer-base";
import { GenSchemaTransformerTypes } from "../gen-schema-transformer-type";

export interface GenSchemaTransformerEnumNames<TGenModel extends GenModel>
  extends GenSchemaTransformerBase<
    TGenModel,
    typeof GenSchemaTransformerTypes.EnumNames
  > {
  readonly sourceFieldKey: keyof TGenModel["fields"];
}
