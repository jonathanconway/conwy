import { GenModel } from "./gen-model";
import { GenSchemaFieldDefault } from "./gen-schema-field-default";
import { GenSchemaFieldType } from "./gen-schema-field-type";
import { GenSchemaFieldValidator } from "./gen-schema-field-validator";

export interface GenSchemaFieldBase<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
  TFieldType extends GenSchemaFieldType,
> {
  readonly type: TFieldType;
  readonly label?: string;
  readonly description?: string;
  readonly default?: GenSchemaFieldDefault<TGenModel, TGenModelField>;
  readonly required?: boolean;
  readonly validators?: readonly GenSchemaFieldValidator<
    TGenModel,
    TGenModelField
  >[];
}
