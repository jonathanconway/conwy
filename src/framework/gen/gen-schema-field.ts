import { GenModel } from "./gen-model";
import {
  GenSchemaFieldMultiSelect,
  GenSchemaFieldMultiSelectDynamic,
  GenSchemaFieldSelect,
  GenSchemaFieldSelectDynamic,
  GenSchemaFieldText,
  GenSchemaFieldTextList,
  GenSchemaFieldTextMultiLine,
  GenSchemaFieldYesNo,
} from "./gen-schema-fields";

export type GenSchemaField<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
> =
  | GenSchemaFieldText<TGenModel, TGenModelField>
  | GenSchemaFieldTextList<TGenModel, TGenModelField>
  | GenSchemaFieldTextMultiLine<TGenModel, TGenModelField>
  | GenSchemaFieldYesNo<TGenModel, TGenModelField>
  | GenSchemaFieldSelect<TGenModel, TGenModelField>
  | GenSchemaFieldSelectDynamic<TGenModel, TGenModelField>
  | GenSchemaFieldMultiSelect<TGenModel, TGenModelField>
  | GenSchemaFieldMultiSelectDynamic<TGenModel, TGenModelField>;
