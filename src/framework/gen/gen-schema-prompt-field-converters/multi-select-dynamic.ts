import { GenRunnerParams } from "../gen-runner";
import { GenSchemaFieldMultiSelectDynamic } from "../gen-schema-fields";
import { GenSchemaRoot } from "../gen-schema-root";
import { PromptObject } from "../gen-utils";

import { convertGenSchemaFieldToPromptFieldBase } from "./base";

export async function convertGenSchemaFieldToPromptFieldMultiSelectDynamic<
  TGenSchemaRoot extends GenSchemaRoot,
>(
  name: string,
  genSchemaField: GenSchemaFieldMultiSelectDynamic<TGenSchemaRoot>,
  valuesSoFar: Partial<TGenSchemaRoot>,
  genRunnerParams: GenRunnerParams,
): Promise<PromptObject> {
  const createOptionsParams = {
    genUtils: genRunnerParams.genUtils,
    valuesSoFar,
  };
  const options = await genSchemaField.createOptions(createOptionsParams);
  const choices = options.map((option) => ({ title: option }));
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
