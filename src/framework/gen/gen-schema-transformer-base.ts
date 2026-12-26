import { GenModel } from "./gen-model";
import { GenSchemaTransformerType } from "./gen-schema-transformer-type";

export interface GenSchemaTransformerBase<
  TGenModel extends GenModel,
  TGenSchemaTransformerType extends GenSchemaTransformerType,
> {
  readonly type: TGenSchemaTransformerType;
}
