import { GenRunnerParams } from "../gen-runner";
import { GenSchemaFieldSelect } from "../gen-schema-fields";
import { GenSchemaRoot } from "../gen-schema-root";
import { PromptObject } from "../gen-utils";

import { convertGenSchemaFieldToPromptFieldBase } from "./base";

export async function convertGenSchemaFieldToPromptFieldSelect<
  TGenSchemaRoot extends GenSchemaRoot,
>(
  name: string,
  genSchemaField: GenSchemaFieldSelect<TGenSchemaRoot>,
  valuesSoFar: Partial<TGenSchemaRoot>,
  genRunnerParams: GenRunnerParams,
): Promise<PromptObject> {
  const choices = genSchemaField.options.map((option) => ({ title: option }));
  const promptFieldBase = await convertGenSchemaFieldToPromptFieldBase(
    name,
    genSchemaField,
    valuesSoFar,
    genRunnerParams,
  );

  return {
    ...promptFieldBase,
    type: "select",
    choices,
  };
}
