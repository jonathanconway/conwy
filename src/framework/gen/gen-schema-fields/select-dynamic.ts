import { GenSchemaFieldBase } from "../gen-schema-field-base";
import { GenSchemaFieldDynamicParams } from "../gen-schema-field-dynamic-params";
import { GenSchemaFieldTypes } from "../gen-schema-field-type";
import { GenSchemaRoot } from "../gen-schema-root";

export interface GenSchemaFieldSelectDynamicCreateOptionsParams<
  TGenSchemaRoot extends GenSchemaRoot,
> extends GenSchemaFieldDynamicParams<TGenSchemaRoot> {}

export interface GenSchemaFieldSelectDynamic<
  TGenSchemaRoot extends GenSchemaRoot,
  TGenSchemaRootField extends
    TGenSchemaRoot[keyof TGenSchemaRoot] = TGenSchemaRoot[keyof TGenSchemaRoot],
> extends GenSchemaFieldBase<
    typeof GenSchemaFieldTypes.SelectDynamic,
    TGenSchemaRoot,
    TGenSchemaRootField
  > {
  // todo: should be MaybePromise, same for multi-select-dynamic
  readonly createOptions: (
    params: GenSchemaFieldSelectDynamicCreateOptionsParams<TGenSchemaRoot>,
  ) => Promise<readonly string[]>;
}
