import { GenRunnerParams } from "../gen-runner";
import { GenSchemaFieldYesNo } from "../gen-schema-fields";
import { GenSchemaRoot } from "../gen-schema-root";
import { PromptObject } from "../gen-utils";

import { convertGenSchemaFieldToPromptFieldBase } from "./base";

export async function convertGenSchemaFieldToPromptFieldYesNo<
  TGenSchemaRoot extends GenSchemaRoot,
>(
  name: string,
  genSchemaField: GenSchemaFieldYesNo<TGenSchemaRoot>,
  valuesSoFar: Partial<TGenSchemaRoot>,
  genRunnerParams: GenRunnerParams,
): Promise<PromptObject> {
  const promptFieldBase = await convertGenSchemaFieldToPromptFieldBase(
    name,
    genSchemaField,
    valuesSoFar,
    genRunnerParams,
  );
  return {
    ...promptFieldBase,
    type: "confirm",
  };
}
