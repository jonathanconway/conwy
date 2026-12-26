import { GenModel } from "./gen-model";
import {
  GenSchemaTransformerCase,
  GenSchemaTransformerEnumNames,
} from "./gen-schema-transformers";

export type GenSchemaTransform<TGenModel extends GenModel> =
  | GenSchemaTransformerCase<TGenModel>
  | GenSchemaTransformerEnumNames<TGenModel>;
