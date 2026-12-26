import { GenModel } from "./gen-model";
import { GenRunnerParams } from "./gen-runner";
import { GenSchemaTransformerCase } from "./gen-schema-transformers";

export type GenSchemaTransformerRunner = <
  TGenModel extends GenModel,
  TGenModelTransforms extends
    TGenModel["transforms"][keyof TGenModel["transforms"]],
>(
  genSchemaTransformer: GenSchemaTransformerCase<
    TGenModel,
    TGenModelTransforms
  >,
  genRunnerParams: GenRunnerParams<TGenModel>,
) => string;
