import { GenModelFieldsMap } from "./gen-model-fields-map";
import { GenRunnerParams } from "./gen-runner";
import { GenSchema } from "./gen-schema";
import { GenSchemaTransform } from "./gen-schema-transform";
import { GenSchemaTransformerRunner } from "./gen-schema-transformer-runner";
import {
  GenSchemaTransformerType,
  GenSchemaTransformerTypes,
} from "./gen-schema-transformer-type";
import { GenSchemaTransformersRoot } from "./gen-schema-transformers-root";
import { runGenSchemaTransformerCase } from "./gen-schema-transformers/gen-schema-transformer-runners";

// todo: move all these into transformers subfolder
export function getGenTransformValues<
  TGenSchemaRoot extends GenModelFieldsMap,
  TGenSchemaTransformersRoot extends GenSchemaTransformersRoot,
>(
  genRunnerParams: GenRunnerParams<TGenSchemaRoot>,
  genSchema: GenSchema<TGenSchemaRoot, TGenSchemaTransformersRoot>,
): Record<keyof TGenSchemaTransformersRoot, string> {
  const transformerValues: Partial<
    Record<keyof TGenSchemaTransformersRoot, string>
  > = {};
  for (const transformKey in genSchema.transforms) {
    const transformer = genSchema.transforms[
      transformKey
    ] as GenSchemaTransform<TGenSchemaRoot>;
    const transformerRunner = GEN_SCHEMA_TRANSFORMER_RUNNER[
      transformer.type
    ] as unknown as GenSchemaTransformerRunner;
    const transformerResult =
      transformerRunner?.(transformer as any, genRunnerParams) ?? "";
    transformerValues[transformKey] = transformerResult;
  }
  return transformerValues as Record<keyof TGenSchemaTransformersRoot, string>;
}

const GEN_SCHEMA_TRANSFORMER_RUNNER: Record<
  GenSchemaTransformerType,
  GenSchemaTransformerRunner
> = {
  [GenSchemaTransformerTypes.Case]: runGenSchemaTransformerCase,
  [GenSchemaTransformerTypes.StorybookPath]: () => "",
};
