import { GenModel } from "../gen-model";
import { GenRunnerParams } from "../gen-runner";
import { GenSchemaFieldSelect } from "../gen-schema-fields";
import { PromptObject } from "../gen-utils";

import { convertGenSchemaFieldToPromptFieldBase } from "./base";

export async function convertGenSchemaFieldToPromptFieldSelect<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
>(
  name: string,
  genSchemaField: GenSchemaFieldSelect<TGenModel, TGenModelField>,
  genRunnerParams: GenRunnerParams<TGenModel>,
): Promise<PromptObject> {
  const choices = genSchemaField.options.map((option) => ({ title: option }));
  const promptFieldBase = await convertGenSchemaFieldToPromptFieldBase(
    name,
    genSchemaField,
    genRunnerParams,
  );

  return {
    ...promptFieldBase,
    type: "select",
    choices,
  };
}
