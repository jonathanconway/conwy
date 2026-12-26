import { kebabCase } from "lodash";

import { sentenceCase } from "../utils/strings";

import { GenModel } from "./gen-model";
import { GenSchemaField } from "./gen-schema-field";

export function generateSchemaFieldLabel<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
>(name: string, genSchemaField: GenSchemaField<TGenModel, TGenModelField>) {
  return genSchemaField.label ?? sentenceCase(kebabCase(name));
}
