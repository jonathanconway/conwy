import { assert, pascalCase, removeEndings } from "../../../utils";
import { GenVariableTransformerTypes } from "../../gen-variable-transformer-type";
import {
  GenSnippetVariableTransformer,
  GenVariableTransformerTransformParams,
} from "../gen-snippet-variable-transformer";
import { getSnippetTabStopIndex } from "../utils.server";

const type = GenVariableTransformerTypes.EnumName;

const tokenMatcher = new RegExp(/(.*)EnumName(s?)/, "g");

function transform(params: GenVariableTransformerTransformParams) {
  const { matchedToken, genContext } = params;
  const { genSchema } = genContext;

  const matchedTokenRoot = getTokenRoot(matchedToken);

  const [, field] = Object.entries(genSchema.fields).find(
    ([fieldName]) => fieldName === matchedTokenRoot,
  )!;
  assert(field.type === "select");

  const optionsPascalCased = field.options.map(pascalCase);
  const optionsPascalCasedString = optionsPascalCased.join(",");

  const snippetTabStopIndex = getSnippetTabStopIndex(params, matchedTokenRoot);

  const output = ` \${${snippetTabStopIndex}|${optionsPascalCasedString}|} `;

  return { output };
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
