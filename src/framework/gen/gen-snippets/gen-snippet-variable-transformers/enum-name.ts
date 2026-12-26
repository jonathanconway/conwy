import {
  pascalCase,
  removeEndings,
  throwUnexpectedSwitchCaseError,
} from "../../../utils";
import { GenModelFieldsMap } from "../../gen-model-fields-map";
import { GenSchemaField } from "../../gen-schema-field";
import { GenSchemaTransformersRoot } from "../../gen-schema-transformers-root";
import { GenVariableTransformerTypes } from "../../gen-variable-transformer-type";
import {
  GenSnippetVariableTransformer,
  GenVariableTransformerTransformParams,
} from "../gen-snippet-variable-transformer";
import { getSnippetTabStopIndex } from "../utils";

const type = GenVariableTransformerTypes.EnumName;

const tokenMatcherRegExp = new RegExp(/.*EnumName(|s)$/g);
const tokenMatcher = (input: string) =>
  Boolean(input.match(tokenMatcherRegExp));

async function transform<
  TGenSchemaRoot extends GenModelFieldsMap,
  TGenSchemaTransformersRoot extends GenSchemaTransformersRoot,
>(
  params: GenVariableTransformerTransformParams<
    TGenSchemaRoot,
    TGenSchemaTransformersRoot
  >,
) {
  const { matchedToken, genContext } = params;
  const { genSchema } = genContext;

  const matchedTokenRoot = getTokenRoot(matchedToken);

  const [, field] = Object.entries(genSchema.fields).find(
    ([fieldName]) => fieldName === matchedTokenRoot,
  )!;

  const options = await getOptions(params, field);

  const optionsPascalCased = options.map(pascalCase);
  const optionsPascalCasedString = optionsPascalCased.join(",");

  const snippetTabStopIndex = getSnippetTabStopIndex(params, matchedTokenRoot);

  const output = `\${${snippetTabStopIndex}|${optionsPascalCasedString}|}`;

  return { output };
}

async function getOptions<
  TGenSchemaRoot extends GenModelFieldsMap,
  TGenSchemaTransformersRoot extends GenSchemaTransformersRoot,
>(
  params: GenVariableTransformerTransformParams<
    TGenSchemaRoot,
    TGenSchemaTransformersRoot
  >,
  field: GenSchemaField<GenModelFieldsMap, any>,
): Promise<readonly string[]> {
  const { genUtils } = params;
  switch (true) {
    case "options" in field: {
      return field.options;
    }
    case "createOptions" in field: {
      return field.createOptions({
        genUtils,
        valuesSoFar: {},
      });
    }
    default:
      throwUnexpectedSwitchCaseError();
  }
  return [];
}

function getTokenRoot(token: string) {
  return removeEndings(token, ["EnumName", "EnumNames"]);
}

export const enumNameGenSnippetVariableTransformer: GenSnippetVariableTransformer =
  {
    type,
    tokenMatcher,
    getTokenRoot,
    transform,
  };
