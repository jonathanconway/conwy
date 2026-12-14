import { kebabCase } from "lodash";

import { sentenceCase } from "../utils/strings";

import { GenSchemaField } from "./gen-schema-field";
import { GenSchemaRoot } from "./gen-schema-root";

export function generateSchemaFieldLabel<
  TGenSchemaRoot extends GenSchemaRoot,
  TGenSchemaRootField extends TGenSchemaRoot[keyof TGenSchemaRoot],
>(
  name: string,
  genSchemaField: GenSchemaField<TGenSchemaRoot, TGenSchemaRootField>,
) {
  return genSchemaField.label ?? sentenceCase(kebabCase(name));
}
