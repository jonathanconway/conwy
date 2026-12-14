import { MaybePromise } from "../utils";

import { GenSchemaRoot } from "./gen-schema-root";
import { GenUtils } from "./gen-utils";

export type GenSchemaFieldDefault<
  TGenSchemaRoot extends GenSchemaRoot,
  TGenSchemaRootField extends
    TGenSchemaRoot[keyof TGenSchemaRoot] = TGenSchemaRoot[keyof TGenSchemaRoot],
> =
  | GenSchemaFieldDefaultValue<TGenSchemaRootField>
  | GenSchemaFieldDefaultFunction<TGenSchemaRoot, TGenSchemaRootField>;

export type GenSchemaFieldDefaultValue<TGenSchemaRootField> =
  TGenSchemaRootField;

export interface GenSchemaFieldDefaultFunctionParams<TGenSchemaRoot> {
  readonly valuesSoFar: Partial<TGenSchemaRoot>;
  readonly genUtils: GenUtils;
}

export type GenSchemaFieldDefaultFunction<
  TGenSchemaRoot extends GenSchemaRoot,
  TGenSchemaRootField extends GenSchemaRoot[keyof GenSchemaRoot],
> = (
  params: GenSchemaFieldDefaultFunctionParams<TGenSchemaRoot>,
) => MaybePromise<TGenSchemaRootField>;
