import { GenSchemaFieldBase } from "../gen-schema-field-base";
import { GenSchemaFieldDynamicParams } from "../gen-schema-field-dynamic-params";
import { GenSchemaFieldTypes } from "../gen-schema-field-type";
import { GenSchemaRoot } from "../gen-schema-root";

export interface GenSchemaFieldMultiSelectDynamicCreateOptionsParams<
  TGenSchemaRoot extends GenSchemaRoot,
> extends GenSchemaFieldDynamicParams<TGenSchemaRoot> {}

export interface GenSchemaFieldMultiSelectDynamic<
  TGenSchemaRoot extends GenSchemaRoot,
  TGenSchemaRootField extends
    TGenSchemaRoot[keyof TGenSchemaRoot] = TGenSchemaRoot[keyof TGenSchemaRoot],
> extends GenSchemaFieldBase<
    typeof GenSchemaFieldTypes.MultiSelectDynamic,
    TGenSchemaRoot,
    TGenSchemaRootField
  > {
  readonly createOptions: (
    params: GenSchemaFieldMultiSelectDynamicCreateOptionsParams<TGenSchemaRoot>,
  ) => Promise<readonly string[]>;
}
