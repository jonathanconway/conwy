import { removeEnding } from "../../../utils";
import { GenModelFieldsMap } from "../../gen-model-fields-map";
import { GenSchemaField } from "../../gen-schema-field";
import { GenSchemaFieldTypes } from "../../gen-schema-field-type";
import { GenSchemaTransformersRoot } from "../../gen-schema-transformers-root";
import { GenVariableTransformerTypes } from "../../gen-variable-transformer-type";
import {
  GenSnippetVariableTransformer,
  GenVariableTransformerTransformParams,
} from "../gen-snippet-variable-transformer";
import { getSnippetTabStopIndex } from "../utils";

const type = GenVariableTransformerTypes.Select;

const tokenMatcherRegExp = new RegExp(/.*Select$/g);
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

  const [, field] = Object.entries(genSchema.fields).find(
    ([fieldName]) => fieldName === matchedToken,
  )!;

  const options = await getOptions(params, field);
  const optionsString = options.join(",");

  const matchedTokenRoot = getTokenRoot(matchedToken);
  const snippetTabStopIndex = getSnippetTabStopIndex(params, matchedTokenRoot);

  const output = `\${${snippetTabStopIndex}|${optionsString}|}`;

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
  switch (field.type) {
    case GenSchemaFieldTypes.Select:
    case GenSchemaFieldTypes.MultiSelect: {
      return field.options;
    }
    case GenSchemaFieldTypes.SelectDynamic:
    case GenSchemaFieldTypes.MultiSelectDynamic: {
      return field.createOptions(params);
    }
  }

  return [];
}

function getTokenRoot(token: string) {
  return removeEnding(token, "Select");
}

export const contentReferenceGenSnippetVariableTransformer: GenSnippetVariableTransformer =
  {
    type,
    tokenMatcher,
    getTokenRoot,
    transform,
  };
