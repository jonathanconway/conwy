import { isFunction } from "lodash";

import { GenRunnerParams } from "../gen-runner";
import { GenSchemaField } from "../gen-schema-field";
import { GenSchemaFieldDefault } from "../gen-schema-field-default";
import { generateSchemaFieldHint } from "../gen-schema-field-hint-generate";
import { generateSchemaFieldLabel } from "../gen-schema-field-label-generate";
import { GenSchemaRoot } from "../gen-schema-root";
import { PromptObject } from "../gen-utils";

export async function convertGenSchemaFieldToPromptFieldBase<
  TGenSchemaRoot extends GenSchemaRoot,
>(
  name: string,
  genSchemaField: GenSchemaField<
    TGenSchemaRoot,
    TGenSchemaRoot[keyof TGenSchemaRoot]
  >,
  valuesSoFar: Partial<TGenSchemaRoot>,
  params: GenRunnerParams,
): Promise<Omit<PromptObject, "type">> {
  const message = generateSchemaFieldLabel(name, genSchemaField);
  const hint = generateSchemaFieldHint(genSchemaField);
  const initial = await evalDefault(
    genSchemaField.default,
    valuesSoFar,
    params,
  );

  return {
    name,
    message,
    hint,
    initial,
  };
}

export async function evalDefault<TGenSchemaRoot extends GenSchemaRoot>(
  default_: GenSchemaFieldDefault<TGenSchemaRoot> | undefined,
  valuesSoFar: Partial<TGenSchemaRoot>,
  params: GenRunnerParams,
) {
  if (!default_) {
    return;
  }

  if (isFunction(default_)) {
    const { genUtils } = params;
    return default_({ valuesSoFar, genUtils });
  }

  return default_;
}
