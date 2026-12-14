import { max } from "lodash";

import { GenRunnerParams } from "../gen-runner";
import { GenSchemaFieldSelectDynamic } from "../gen-schema-fields";
import { GenSchemaRoot } from "../gen-schema-root";
import { PromptObject } from "../gen-utils";

import { convertGenSchemaFieldToPromptFieldBase, evalDefault } from "./base";

export async function convertGenSchemaFieldToPromptFieldSelectDynamic<
  TGenSchemaRoot extends GenSchemaRoot,
>(
  name: string,
  genSchemaField: GenSchemaFieldSelectDynamic<TGenSchemaRoot>,
  valuesSoFar: Partial<TGenSchemaRoot>,
  genRunnerParams: GenRunnerParams,
): Promise<PromptObject> {
  const createOptionsParams = {
    genUtils: genRunnerParams.genUtils,
    valuesSoFar,
  };
  const promptFieldBase = await convertGenSchemaFieldToPromptFieldBase(
    name,
    genSchemaField,
    valuesSoFar,
    genRunnerParams,
  );
  const options = await genSchemaField.createOptions(createOptionsParams);
  const choices = options.map((option) => ({ title: option }));
  const defaultEvald = await evalDefault(
    genSchemaField.default,
    valuesSoFar,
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
