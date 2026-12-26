import { max } from "lodash";

import { GenModel } from "../gen-model";
import { GenRunnerParams } from "../gen-runner";
import { GenSchemaFieldSelectDynamic } from "../gen-schema-fields";
import { PromptObject } from "../gen-utils";

import { convertGenSchemaFieldToPromptFieldBase, evalDefault } from "./base";

export async function convertGenSchemaFieldToPromptFieldSelectDynamic<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
>(
  name: string,
  genSchemaField: GenSchemaFieldSelectDynamic<TGenModel, TGenModelField>,
  genRunnerParams: GenRunnerParams<TGenModel>,
): Promise<PromptObject> {
  const createOptionsParams = {
    genUtils: genRunnerParams.genUtils,
  };
  const promptFieldBase = await convertGenSchemaFieldToPromptFieldBase(
    name,
    genSchemaField,
    genRunnerParams,
  );
  const options = await genSchemaField.createOptions(createOptionsParams);
  const choices = options.map((option) => ({ title: option }));
  const defaultEvald = await evalDefault(
    genSchemaField.default,
    genRunnerParams,
  );
  const initial = defaultEvald ? max([options.indexOf(defaultEvald), 0]) : 0;

  return {
    ...promptFieldBase,
    type: "select",
    choices,
    initial,
  };
}
