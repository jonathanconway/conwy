import { GenModel } from "../gen-model";
import { GenRunnerParams } from "../gen-runner";
import { GenSchemaField } from "../gen-schema-field";
import { PromptObject } from "../gen-utils";

import { convertGenSchemaFieldToPromptFieldBase } from "./base";

export async function convertGenSchemaFieldToPromptFieldTextMultiLine<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
>(
  name: string,
  genSchemaField: GenSchemaField<TGenModel, TGenModelField>,
  genRunnerParams: GenRunnerParams<TGenModel>,
): Promise<PromptObject> {
  const promptFieldBase = await convertGenSchemaFieldToPromptFieldBase(
    name,
    genSchemaField,
    genRunnerParams,
  );
  return {
    ...promptFieldBase,
    type: "text",
  };
}
