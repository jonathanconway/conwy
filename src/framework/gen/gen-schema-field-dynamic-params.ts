import { GenSchemaRoot } from "./gen-schema-root";
import { GenUtils } from "./gen-utils";

export interface GenSchemaFieldDynamicParams<
  TGenSchemaRoot extends GenSchemaRoot,
> {
  readonly genUtils: GenUtils;
  readonly valuesSoFar?: Partial<TGenSchemaRoot>;
}
