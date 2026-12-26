import { GenModel } from "../gen-model";
import { GenRunnerParams } from "../gen-runner";
import { GenSchemaFieldYesNo } from "../gen-schema-fields";
import { PromptObject } from "../gen-utils";

import { convertGenSchemaFieldToPromptFieldBase } from "./base";

export async function convertGenSchemaFieldToPromptFieldYesNo<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
>(
  name: string,
  genSchemaField: GenSchemaFieldYesNo<TGenModel, TGenModelField>,
  genRunnerParams: GenRunnerParams<TGenModel>,
): Promise<PromptObject> {
  const promptFieldBase = await convertGenSchemaFieldToPromptFieldBase(
    name,
    genSchemaField,
    genRunnerParams,
  );
  return {
    ...promptFieldBase,
    type: "confirm",
  };
}
