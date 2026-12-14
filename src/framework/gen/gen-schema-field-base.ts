import { GenSchemaFieldDefault } from "./gen-schema-field-default";
import { GenSchemaFieldType } from "./gen-schema-field-type";
import { GenSchemaFieldValidator } from "./gen-schema-field-validator";
import { GenSchemaRoot } from "./gen-schema-root";

export interface GenSchemaFieldBase<
  TFieldType extends GenSchemaFieldType,
  TGenSchemaRoot extends GenSchemaRoot,
  TGenSchemaRootField extends
    TGenSchemaRoot[keyof TGenSchemaRoot] = TGenSchemaRoot[keyof TGenSchemaRoot],
> {
  readonly type: TFieldType;
  readonly label?: string;
  readonly description?: string;
  readonly default?: GenSchemaFieldDefault<TGenSchemaRoot, TGenSchemaRootField>;
  readonly required?: boolean;
  readonly validators?: readonly GenSchemaFieldValidator<
    TGenSchemaRoot,
    TGenSchemaRootField
  >[];
}
