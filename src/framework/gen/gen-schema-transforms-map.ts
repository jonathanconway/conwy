import { GenModel } from "./gen-model";
import { GenSchemaTransform } from "./gen-schema-transform";

export type GenSchemaTransformsMap<TGenModel extends GenModel> = Record<
  keyof TGenModel["transforms"],
  GenSchemaTransform<TGenModel>
>;
