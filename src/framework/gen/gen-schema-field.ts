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
import { GenSchemaRoot } from "./gen-schema-root";

export type GenSchemaField<
  TGenSchemaRoot extends GenSchemaRoot,
  TGenSchemaRootField extends TGenSchemaRoot[keyof TGenSchemaRoot],
> =
  | GenSchemaFieldText<TGenSchemaRoot, TGenSchemaRootField>
  | GenSchemaFieldTextList<TGenSchemaRoot, TGenSchemaRootField>
  | GenSchemaFieldTextMultiLine<TGenSchemaRoot, TGenSchemaRootField>
  | GenSchemaFieldYesNo<TGenSchemaRoot, TGenSchemaRootField>
  | GenSchemaFieldSelect<TGenSchemaRoot, TGenSchemaRootField>
  | GenSchemaFieldSelectDynamic<TGenSchemaRoot, TGenSchemaRootField>
  | GenSchemaFieldMultiSelect<TGenSchemaRoot, TGenSchemaRootField>
  | GenSchemaFieldMultiSelectDynamic<TGenSchemaRoot, TGenSchemaRootField>;
