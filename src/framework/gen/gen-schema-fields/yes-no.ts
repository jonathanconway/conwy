import { GenSchemaFieldBase } from "../gen-schema-field-base";
import { GenSchemaFieldTypes } from "../gen-schema-field-type";
import { GenSchemaRoot } from "../gen-schema-root";

export interface GenSchemaFieldYesNo<
  TGenSchemaRoot extends GenSchemaRoot,
  TGenSchemaRootField extends
    TGenSchemaRoot[keyof TGenSchemaRoot] = TGenSchemaRoot[keyof TGenSchemaRoot],
> extends GenSchemaFieldBase<
    typeof GenSchemaFieldTypes.YesNo,
    TGenSchemaRoot,
    TGenSchemaRootField
  > {}
