import { GenModel } from "../../gen-model";
import { GenRunnerParams } from "../../gen-runner";
import { GenSchemaTransformerEnumNames } from "../enum-names";

export function runGenSchemaTransformerEnumNames<TGenModel extends GenModel>(
  genSchemaTransformer: GenSchemaTransformerEnumNames<TGenModel>,
  genRunnerParams: GenRunnerParams<TGenModel>,
) {
  const { valuesSoFar } = genRunnerParams;
  const { sourceFieldKey: sourceField } = genSchemaTransformer;

  const sourceValue = valuesSoFar[sourceField] as readonly string[];
  const transformedValue = sourceValue.join(", ");

  return transformedValue;
}
