import { GenModel } from "../gen-model";
import { GenRunnerParams } from "../gen-runner";
import { GenSchemaFieldMultiSelectDynamic } from "../gen-schema-fields";
import { PromptObject } from "../gen-utils";

import { convertGenSchemaFieldToPromptFieldBase } from "./base";

export async function convertGenSchemaFieldToPromptFieldMultiSelectDynamic<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
>(
  name: string,
  genSchemaField: GenSchemaFieldMultiSelectDynamic<TGenModel, TGenModelField>,
  genRunnerParams: GenRunnerParams<TGenModel>,
): Promise<PromptObject> {
  const createOptionsParams = {
    genUtils: genRunnerParams.genUtils,
  };
  const options = await genSchemaField.createOptions(createOptionsParams);
  const choices = options.map((option) => ({ title: option }));
  const promptFieldBase = await convertGenSchemaFieldToPromptFieldBase(
    name,
    genSchemaField,
    genRunnerParams,
  );

  return {
    ...promptFieldBase,
    type: "multiselect",
    choices,
  };
}
