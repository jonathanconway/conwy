import { GenRunnerParams } from "../gen-runner";
import { GenSchemaFieldMultiSelect } from "../gen-schema-fields";
import { GenSchemaRoot } from "../gen-schema-root";
import { PromptObject } from "../gen-utils";

import { convertGenSchemaFieldToPromptFieldBase } from "./base";

export async function convertGenSchemaFieldToPromptFieldMultiSelect<
  TGenSchemaRoot extends GenSchemaRoot,
>(
  name: string,
  genSchemaField: GenSchemaFieldMultiSelect<TGenSchemaRoot>,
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
    type: "multiselect",
    choices,
  };
}
