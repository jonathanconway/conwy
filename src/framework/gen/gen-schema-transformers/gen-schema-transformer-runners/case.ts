import { camelCase, kebabCase, lowerCase, snakeCase, upperCase } from "lodash";

import { CaseType, CaseTypes, pascalCase, titleCase } from "../../../utils";
import { GenModel } from "../../gen-model";
import { GenRunnerParams } from "../../gen-runner";
import { GenSchemaTransformerCase } from "../case";

export function runGenSchemaTransformerCase<
  TGenModel extends GenModel,
  TGenModelTransform extends
    TGenModel["transforms"][keyof TGenModel["transforms"]],
>(
  genSchemaTransformer: GenSchemaTransformerCase<TGenModel, TGenModelTransform>,
  genRunnerParams: GenRunnerParams<TGenModel>,
) {
  const { valuesSoFar } = genRunnerParams;
  const { caseType, sourceFieldKey: sourceField } = genSchemaTransformer;

  const caseTypeFn = selectCaseTypeFn(caseType);

  const sourceValue = valuesSoFar[sourceField];
  const transformedValue = caseTypeFn(sourceValue);

  return transformedValue;
}

function selectCaseTypeFn(caseType: CaseType) {
  switch (caseType) {
    case CaseTypes.Upper:
      return upperCase;
    case CaseTypes.Lower:
      return lowerCase;
    case CaseTypes.Title:
      return titleCase;
    case CaseTypes.Camel:
      return camelCase;
    case CaseTypes.Pascal:
      return pascalCase;
    case CaseTypes.Snake:
      return snakeCase;
    case CaseTypes.Kebab:
      return kebabCase;
  }
}
