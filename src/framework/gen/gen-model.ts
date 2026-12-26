import { GenModelFieldsMap } from "./gen-model-fields-map";
import { GenModelTransformsMap } from "./gen-model-transforms-map";

export interface GenModel<
  TGenModelFieldsMap extends GenModelFieldsMap = GenModelFieldsMap,
  TGenModelTransformsMap extends GenModelTransformsMap = GenModelTransformsMap,
> {
  readonly name: string;
  readonly fields: TGenModelFieldsMap;
  readonly transforms: TGenModelTransformsMap;
}
