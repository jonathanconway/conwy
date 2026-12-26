import { GenModel } from "./gen-model";
import { GenSchemaFieldsMap } from "./gen-schema-fields-map";
import { GenSchemaTransformsMap } from "./gen-schema-transforms-map";

export interface GenSchema<TGenModel extends GenModel> {
  readonly name: string;
  readonly fields: GenSchemaFieldsMap<TGenModel>;
  readonly transforms: GenSchemaTransformsMap<TGenModel>;
}
