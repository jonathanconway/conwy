import { GenSchemaTransformerTypes } from "./gen-schema-transformer-type";
import { runGenSchemaTransformerCase } from "./gen-schema-transformers/gen-schema-transformer-runners";

export const GEN_SCHEMA_TRANSFORMER_RUNNERS_BY_TYPE = {
  [GenSchemaTransformerTypes.Case]: runGenSchemaTransformerCase,
  // todo: lookup transform
};
