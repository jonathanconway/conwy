import { GenModel } from "./gen-model";
import { GenSchemaField } from "./gen-schema-field";

export type GenSchemaFieldsMap<TGenModel extends GenModel> = Record<
  keyof TGenModel["fields"],
  GenSchemaField<TGenModel, TGenModel["fields"][keyof TGenModel["fields"]]>
>;
