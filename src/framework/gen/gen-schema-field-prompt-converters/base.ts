import { isFunction } from "lodash";

import { GenModel } from "../gen-model";
import { GenModelFieldsMap } from "../gen-model-fields-map";
import { GenModelTransformsMap } from "../gen-model-transforms-map";
import { GenRunnerParams } from "../gen-runner";
import { GenSchemaField } from "../gen-schema-field";
import { GenSchemaFieldDefault } from "../gen-schema-field-default";
import { generateSchemaFieldHint } from "../gen-schema-field-hint-generate";
import { generateSchemaFieldLabel } from "../gen-schema-field-label-generate";
import { GenSchemaFieldType } from "../gen-schema-field-type";
import { PromptObject } from "../gen-utils";

export async function convertGenSchemaFieldToPromptFieldBase<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
>(
  name: string,
  genSchemaField: GenSchemaField<TGenModel, TGenModelField>,
  genRunnerParams: GenRunnerParams<TGenModel>,
): Promise<Omit<PromptObject, "type">> {
  const message = generateSchemaFieldLabel(name, genSchemaField);
  const hint = generateSchemaFieldHint(genSchemaField);
  const initial = await evalDefault(genSchemaField.default, genRunnerParams);

  return {
    name,
    message,
    hint,
    initial,
  };
}

export async function evalDefault<
  TGenModel extends GenModel,
  TGenModelField extends TGenModel["fields"][keyof TGenModel["fields"]],
>(
  default_: GenSchemaFieldDefault<TGenModel, TGenModelField> | undefined,
  genRunnerParams: GenRunnerParams<TGenModel>,
) {
  if (!default_) {
    return;
  }

  if (isFunction(default_)) {
    const { genUtils, valuesSoFar } = genRunnerParams;
    return default_({ valuesSoFar, genUtils });
  }

  return default_;
}
