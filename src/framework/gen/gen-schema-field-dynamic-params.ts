import { GenModel } from "./gen-model";
import { GenUtils } from "./gen-utils";

export interface GenSchemaFieldDynamicParams<TGenModel extends GenModel> {
  readonly genUtils: GenUtils;
  readonly valuesSoFar?: Partial<TGenModel["fields"]>;
}
